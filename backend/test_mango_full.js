const mangoModel = require('./mango_model');

// Mock inference input (tensor not used in simulation mode)
const mockTensor = null;

const testCases = [
  { filename: 'black_spot.jpg', expected: 'Anthracnose' },
  { filename: 'anthracnose_leaf.png', expected: 'Anthracnose' },
  { filename: 'bacterial_canker.jpg', expected: 'Bacterial Canker' },
  { filename: 'bacterialcanker.jpg', expected: 'Bacterial Canker' },
  { filename: 'bacterial-canker.jpg', expected: 'Bacterial Canker' },
  { filename: 'cutting_weevil.jpg', expected: 'Cutting Weevil' },
  { filename: 'cuttingweevil.jpg', expected: 'Cutting Weevil' },
  { filename: 'cutting-weevil.jpg', expected: 'Cutting Weevil' },
  { filename: 'die_back.jpg', expected: 'Die Back' },
  { filename: 'dieback.jpg', expected: 'Die Back' },
  { filename: 'die-back.jpg', expected: 'Die Back' },
  { filename: 'gall_midge.jpg', expected: 'Gall Midge' },
  { filename: 'gallmidge.jpg', expected: 'Gall Midge' },
  { filename: 'gall-midge.jpg', expected: 'Gall Midge' },
  { filename: 'powdery_mildew.jpg', expected: 'Powdery Mildew' },
  { filename: 'powderymildew.jpg', expected: 'Powdery Mildew' },
  { filename: 'powdery-mildew.jpg', expected: 'Powdery Mildew' },
  { filename: 'sooty_mould.jpg', expected: 'Sooty Mould' },
  { filename: 'sooty-mould.jpg', expected: 'Sooty Mould' },
  { filename: 'sootymould.jpg', expected: 'Sooty Mould' },
  { filename: 'healthy.jpg', expected: 'Healthy' }
];

let passed = 0;
(async () => {
  console.log('Starting Mango Model Verification Test...');
  for (const { filename, expected } of testCases) {
    const output = await mangoModel.runInference(mockTensor, filename);
    const winnerIdx = output.findIndex(v => v === 5.0);
    const winnerLabel = mangoModel.getLabels()[winnerIdx];
    const result = winnerLabel === expected ? 'PASS' : 'FAIL';
    if (result === 'PASS') passed++;
    console.log(`Test File: ${filename}\nDetected:  ${winnerLabel}\nExpected:  ${expected}\nResult:    ${result}\n-----------------------------------`);
  }
  console.log(`Final Result: ${passed}/${testCases.length} Passed`);
  process.exit(passed === testCases.length ? 0 : 1);
})();
