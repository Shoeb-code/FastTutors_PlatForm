
export const calculateFastCoins = (fee) => {
    if (fee >= 3000 && fee < 4000) {
      return 100;
    }
    if (fee >= 4000 && fee < 5000) {
      return 149;
    }
  
    if (fee >= 5000 && fee < 7000) {
      return 199;
    }
  
    if (fee >= 7000) {
      return 249;
    }
    return 79; // below ₹3000
  };