import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "database", "urls.db");

const db = new Database(dbPath);

export default db;

//Store in a map that will consist of strings
const store = new Map<string, string>();

//Save Url that will save the code and URL
export function saveUrl(code: string, url: string) :void {
    const statement = db.prepare(
        "INSERT INTO urls (short_code, original_url) VALUES (?, ?)"
    );
    statement.run(code, url)
}

//get the shortened URL
export function getUrl(code: string): string | undefined {
    const statement = db.prepare(
        "SELECT original_url FROM urls WHERE short_code = ?"
    );
     const result = statement.get(code) as
        { original_url: string } | undefined;

    return result?.original_url;
}