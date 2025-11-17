module.exports = {
  default: {
    require: ['features/step-definitions/*.js'],
    format: ['html:reports/report.html'],
    requireModule: ['@babel/register'],
   timeout: 10000, // Timeout global 10 detik
  }
};