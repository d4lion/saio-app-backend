import dotenv from "dotenv"
dotenv.config()

// Config
import { config } from "./config"

// Import listeners
import "./listeners/listeners"

// Import app
import app from "./index"

// Logger
import { createLogger } from "./lib/logger"

const logger = createLogger("SERVER")

app.listen(3000, () => {
  logger.info(`Enviroment: ${process.env.ENVIROMENT}`)
  logger.info(`Wompi event key: ${config.wompiEventKey}`)
  logger.info(`PAYMENT PREMIUM LINK: ${config.paymentLinks.short.premium}`)
  logger.info(`PAYMENT STANDARD LINK: ${config.paymentLinks.short.standard}`)
  logger.info("App running on port 3000")
})
