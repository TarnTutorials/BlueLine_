import { type Request, type Response, type NextFunction } from 'express'
import { writeFileSync } from 'fs'

export const logit = (req: Request, res: Response, next: NextFunction): void => {
  const currentDatetime = new Date()

  const formattedDate = currentDatetime.toLocaleString('sv') // Because Sweden's time format is nice.

  const logStr = `[${formattedDate}] ${req.ip} ${req.method}:${req.statusCode} - ${req.url} ${JSON.stringify(req.body, null, 2)}`

  console.log(logStr)
  writeFileSync(process.env.LOG_FILE ?? 'logit-requests.log', logStr + '\n', { encoding: 'utf8', flag: 'a' })

  next()
}
