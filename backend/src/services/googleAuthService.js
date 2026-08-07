import axios from 'axios';

class GoogleAuthService {
  async getUserInfo(accessToken) {
    try {
      const response = await axios.get(
        'https://www.googleapis.com/oauth2/v3/userinfo',
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      return response.data;
    } catch (error) {
        const error = new Error(
            'Invalid Google access token',
        );

        error.statusCode = 400;
        throw error;
    }
  }
}

export default new GoogleAuthService();
