// src/utils/api.js

const BASE_URL = 'https://api.multiplayers.in/api/admin/auth';

/**
 * Login API
 * Sends email and password to get OTP
 */
export const login = async (email, password) => {
  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('❌ Login failed:', data);
      return { error: data.message || 'Login failed' };
    }

    console.log('✅ Login response:', data);
    return data;
  } catch (error) {
    console.error('🚨 Login error:', error);
    return { error: 'Unexpected error during login' };
  }
};

/**
 * OTP Verification API
 * Verifies the code and returns JWT token
 */
export const verifyOtp = async (email, otp) => {
  try {
    const res = await fetch(`${BASE_URL}/verify-2fa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code: otp }), // backend expects `code` key
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('❌ OTP verification failed:', data);
      return { error: data.message || 'OTP verification failed' };
    }

    console.log('✅ OTP verified, token received:', data.token);
    return data;
  } catch (error) {
    console.error('🚨 OTP verification error:', error);
    return { error: 'Unexpected error during OTP verification' };
  }
};

/**
 * Fetch Admin Profile API
 * Requires a valid JWT token in Authorization header
 */
export const getProfile = async (token) => {
  try {
    console.log('🔐 Fetching profile with token:', token);

    const res = await fetch(`${BASE_URL}/profile`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const contentType = res.headers.get('content-type');
    let data;

    if (contentType && contentType.includes('application/json')) {
      data = await res.json();
    } else {
      const text = await res.text();
      console.error('⚠️ Unexpected response format:', text);
      throw new Error(`Unexpected response: ${text}`);
    }

    if (!res.ok) {
      console.error('❌ Profile fetch failed:', data);
      return { error: data.message || 'Failed to fetch profile' };
    }

    console.log('✅ Profile fetched successfully:', data);
    return data;
  } catch (error) {
    console.error('🚨 Profile fetch error:', error.message);
    return { error: 'Unexpected error while fetching profile' };
  }
};
