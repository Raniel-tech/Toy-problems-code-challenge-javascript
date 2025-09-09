function calculateNetSalary(grossSalary) {
  // 1. NSSF (Feb 2025 rates)
  let nssfTier1 = Math.min(grossSalary, 8000) * 0.06; // 6% up to 8,000
  let nssfTier2 = 0;
  if (grossSalary > 8000) {
    nssfTier2 = Math.min(grossSalary - 8000, 72000 - 8000) * 0.06; // 6% up to 72,000
  }
  let nssf = nssfTier1 + nssfTier2;

  // 2. Taxable Pay = Gross - NSSF
  let taxablePay = grossSalary - nssf;

  // 3. PAYE (2025 bands)
  let paye = 0;
  if (taxablePay <= 24000) {
    paye = taxablePay * 0.1;
  } else if (taxablePay <= 32333) {
    paye = (24000 * 0.1) + ((taxablePay - 24000) * 0.25);
  } else if (taxablePay <= 500000) {
    paye = (24000 * 0.1) + (8333 * 0.25) + ((taxablePay - 32333) * 0.3);
  } else if (taxablePay <= 800000) {
    paye = (24000 * 0.1) + (8333 * 0.25) + (467667 * 0.3) + ((taxablePay - 500000) * 0.325);
  } else {
    paye = (24000 * 0.1) + (8333 * 0.25) + (467667 * 0.3) + (300000 * 0.325) + ((taxablePay - 800000) * 0.35);
  }

  // Apply Personal Relief (Ksh 2,400 per month)
  paye = Math.max(paye - 2400, 0);

  // 4. SHIF = 2.75% of gross salary
  let shif = grossSalary * 0.0275;

  // 5. Housing Levy = 1.5% of gross salary
  let housingLevy = grossSalary * 0.015;

  // 6. Net Salary
  let netSalary = grossSalary - (nssf + paye + shif + housingLevy);

  return {
    grossSalary: grossSalary,
    nssf: nssf.toFixed(2),
    taxablePay: taxablePay.toFixed(2),
    paye: paye.toFixed(2),
    shif: shif.toFixed(2),
    housingLevy: housingLevy.toFixed(2),
    netSalary: netSalary.toFixed(2)
  };
}

// Export for Node.js testing
if (typeof module !== "undefined" && module.exports) {
  module.exports = calculateNetSalary;
}

// Example test cases
console.log(calculateNetSalary(20000));   
console.log(calculateNetSalary(50000));   
console.log(calculateNetSalary(100000));  
