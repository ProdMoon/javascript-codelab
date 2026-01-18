export function assertEqual(actual, expected) {
  if (actual !== expected) {
    console.error(`Assertion Failed: Expected ${expected}, but got ${actual}`);
    return false;
  }
  return true;
}

export function checkIfPassed(passedArray) {
  const passedCount = passedArray.filter(v => v).length;
  console.log(`Passed ${passedCount} / ${passedArray.length} tests.`);
  if (passedCount !== passedArray.length) {
    console.log('Test Failed');
    return;
  }
  console.log('All Test Passed!');
}