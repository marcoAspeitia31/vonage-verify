import { Auth } from '@vonage/auth';
import { SMS } from '@vonage/sms';
import logger from '../utils/logger.js';
import { maskPhone } from '../utils/maskPhone.js';

const credentials = new Auth({
  apiKey: process.env.VONAGE_API_KEY,
  apiSecret: process.env.VONAGE_API_SECRET
});
const options = {};
const smsClient = new SMS(credentials, options);

/**
 * 
 * @param {string} to - Phone number in international format
 * @param {string} message - Text to send
 * @throws {Error} - In case of API or network failure
 */
export async function sendSms(to, message) {

    try {
        const response = await smsClient.send({
            to,
            from: 'Vonage',
            text: message
        });

        const messageStatus = response.messages?.[0]?.status;
        const errorText = response.messages?.[0]?.['error-text'];

        logger.info(`[Vonage SMS] Response status: ${messageStatus}, to: ${maskPhone(to)}`);

        if( messageStatus !== '0' ) {

            logger.error('[Vonage SMS] Failed:', errorText);
            throw new Error('[S001] SMS sending error');

        }

        logger.info('[Vonage SMS] Succesfully sent');
    } catch (err) {
        if (err.message?.match(/^\[[A-Z0-9]+\]/)) {
            throw err;
        }
        logger.error(`[Vonage SMS] Error: ${err}`);
        throw new Error('[S500] The SMS could not be sent. Please try again later.');
    }
    
}