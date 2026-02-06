import rateLimit from '../utils/rateLimit';

export default {
  get utils() {
    return {
      rateLimit: { rateLimit },
    };
  },
};

