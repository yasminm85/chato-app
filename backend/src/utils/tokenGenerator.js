import crypto from 'crypto';

class TokenGenerator {
    generateVerificationToken() {
        return crypto.randomBytes(32).toString('hex');
    }
}

export default new TokenGenerator();