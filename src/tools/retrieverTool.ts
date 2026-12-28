import { tool } from "@langchain/core/tools";
import {z} from 'zod'
import { pipeline } from "@xenova/transformers"
import { dbPool } from "../db/pool.js";
import { type RunnableConfig } from "@langchain/core/runnables";
import type { Source } from "../../lib/citations.js";
// import { SystemMessage } from "@langchain/core/messages"

let embedderPipeline:any=null

export const postgresRetrieverTool = tool(
    async({query},config:RunnableConfig)=>{
        const userId = config?.configurable?.user_id

        if(!userId){
            console.error("[TOOL] Missing userId in tool config!");
            return "An error occurred: User context lost."
        }
        // Shared by every search in this request, so numbers stay unique across searches
        const sources: Source[] = config.configurable?.sources ?? []
        console.log(`[TOOL]  AI chose to search the database for: "${query}"`)

        if(!embedderPipeline){
            embedderPipeline = await pipeline('feature-extraction','Xenova/all-MiniLM-L6-v2')
        }

     try{

        

        const output = await embedderPipeline(query, { pooling: 'mean', normalize: true })
            const vectorString = `[${Array.from(output.data).join(",")}]`

            const dbResult = await dbPool.query(
                `SELECT m.id, m.content, d.id AS document_id, d.filename, kb.chunk_index
                 FROM match_documents_hybrid($1, $2::vector(384), 5, $3) m
                 JOIN knowledge_base kb ON kb.id = m.id
                 JOIN documents d ON d.id = kb.document_id
                 ORDER BY m.score DESC, m.id`,
                [query, vectorString,userId]
            )

            if (dbResult.rows.length === 0) {
                return "No relevant documents found in the database."
            }

            const formattedDocs = dbResult.rows
            .map((row)=>{
                const passage = (row.chunk_index ?? 0) + 1
                let source = sources.find(s => s.documentId === row.document_id && s.passage === passage)
                if(!source){
                    source = { n: sources.length + 1, documentId: row.document_id, filename: row.filename, passage, content: row.content }
                    sources.push(source)
                }
                return `[${source.n}] Document: ${source.filename}\nContent:\n${source.content}\n---`
            })
            .join(`\n\n`)

            console.log(`[TOOL]  Found ${dbResult.rows.length} relevant PDF chunks.`)
            return formattedDocs

        } catch (error) {
            console.error(error);
            return "An error occurred while searching the database.";
        }
    },
    {
        name: "search",
        description: "Always use this tool first when a user asks about internal company policies, uploaded PDFs, or specific rules.",
        schema: z.object({
            query: z.string().describe("The specific search phrase to look up in the vector database.")
        })
    }
);