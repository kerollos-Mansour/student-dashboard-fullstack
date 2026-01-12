import authReducer, { login, logout } from '../store/slices/authSlice';

describe('Auth Slice', () => {
    const initialState = {
        isAuthenticated: false,
    };

    it('should handle initial state', () => {
        expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    it('should handle login', () => {
        const actual = authReducer(initialState, login());
        expect(actual.isAuthenticated).toBe(true);
    });

    it('should handle logout', () => {
        const authenticatedState = { isAuthenticated: true };
        const actual = authReducer(authenticatedState, logout());
        expect(actual.isAuthenticated).toBe(false);
    });
});
