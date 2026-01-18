#!/usr/bin/env node
import { Command } from 'commander';
import { run_1_1, run_1_2, run_1_3 } from './runner.js';

const program = new Command();

program
  .name('javascript-codelab')
  .version('1.0.0');

program
  .command('1-1')
  .description('Level 1 - 1. 사용자 역할 알아내기')
  .action(run_1_1);

program
  .command('1-2')
  .description('Level 1 - 2. 할인 쿠폰 적용하기')
  .action(run_1_2);

program
  .command('1-3')
  .description('Level 1 - 3. 부가가치세 포함 가격 계산하기')
  .action(run_1_3);

program
  .command('1')
  .description('Run all Level 1 tests')
  .action(() => {
    run_1_1();
    run_1_2();
    run_1_3();
  });

program.parse(process.argv);