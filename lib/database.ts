//Store in a map that will consist of strings
const store = new Map<string, string>();

//Save Url that will save the code and URL
export async function saveUrl(code: string, url: string) {
    return store.set(code, url);
}

//get the shortened URL
export async function getUrl(code: string){
    return store.get(code) ?? null;
}