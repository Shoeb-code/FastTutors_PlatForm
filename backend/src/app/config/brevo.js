import SibApiV3Sdk from "sib-api-v3-sdk";

import { env } from "./env.js";

const defaultClient = SibApiV3Sdk.ApiClient.instance;

const apiKey = defaultClient.authentications["api-key"];

apiKey.apiKey = (env.BREVO_API_KEY || "").trim();

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

export default apiInstance;