// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Records the real operation's failure so execution and error assertions stay separate. */
export function captureThrownError(operation) {
  try {
    operation();
    return null;
  } catch (error) {
    return error;
  }
}
