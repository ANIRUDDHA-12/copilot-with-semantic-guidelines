import {TavilySearch} from '@langchain/tavily'


// Off by default: Tavily is an external service, so queries sent to it can expose
// confidential terms. The constructor also throws when TAVILY_API_KEY is missing.
export const webSearchTool = process.env.ENABLE_WEB_SEARCH !== 'true' ? null : new TavilySearch({
    maxResults: 2,
    description: "Use this tool to search the live internet for current events, news, live prices, or any information you cannot find in the internal database."
});