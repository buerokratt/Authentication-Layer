import http from './http.service';

class AuthenticationService {
  loginWithTaraJwt(): Promise<void> {
    return http.get('/auth/tara/login');
  }
}

export default new AuthenticationService();
