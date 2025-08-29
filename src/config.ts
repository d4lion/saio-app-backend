import { createLogger } from "./lib/logger"

const logger = createLogger("ENVIROMENT CONFIG")

// Constants
const ENVIRONMENT = process.env.ENVIROMENT

export const config = {
  wompiEventKey:
    ENVIRONMENT === "prod"
      ? process.env.WOMPI_PROD_EVENTS_KEY
      : process.env.WOMPI_SANDBOX_EVENTS_KEY,
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID || "",
    privateKey: process.env.FIREBASE_PRIVATE_KEY || "",
    privateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID || "",
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL || "",
  },
  paymentLinks: {
    // Short links
    short: {
      premium:
        ENVIRONMENT === "prod"
          ? process.env.PROD_BOLETA_PREMIUM_SHORT_LINK
          : process.env.TEST_BOLETA_PREMIUM_SHORT_LINK,
      standard:
        ENVIRONMENT === "prod"
          ? process.env.PROD_BOLETA_ESTANDAR_SHORT_LINK
          : process.env.TEST_BOLETA_ESTANDAR_SHORT_LINK,
    },
    // Full links
    full: {
      premium:
        ENVIRONMENT === "prod"
          ? process.env.PROD_BOLETA_PREMIUM_FULL_LINK
          : process.env.TEST_BOLETA_PREMIUM_FULL_LINK,
      standard:
        ENVIRONMENT === "prod"
          ? process.env.PROD_BOLETA_ESTANDAR_FULL_LINK
          : process.env.TEST_BOLETA_ESTANDAR_FULL_LINK,
    },
  },
}

logger.info("File loaded successfully")
