import fs from 'fs'
import{parse} from 'csv-parse/sync'

export interface formData{
    firstName: string
    lastName: string
    email: string
    password: string
    feedback: string
}

export function readCSV(filePath: string)
{
    const fileContent = fs.readFileSync(filePath, 'utf-8')

    const records: formData[] = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    })

    return records
}