#!/usr/bin/env node
import { Command } from 'commander';
import { assertEqual, checkIfPassed } from './util.js';

const program = new Command();

program
  .name('javascript-codelab')
  .version('1.0.0');

program
  .command('1-1')
  .description('Level 1 - 1. 사용자 역할 알아내기')
  .action(async () => {
    const module = await import('./level-1/1-get-user-role-response.js')
    const { getUserRoleResponse } = module;
    console.log('Running test...');
    
    const passedArray = [];
    passedArray.push(assertEqual(getUserRoleResponse('홍길동', 'admin'), '홍길동님의 역할은 관리자입니다.'));
    passedArray.push(assertEqual(getUserRoleResponse('김철수', 'user'), '김철수님의 역할은 일반 사용자입니다.'));
    passedArray.push(assertEqual(getUserRoleResponse('이영희', 'guest'), '이영희님의 역할은 손님입니다.'));
    passedArray.push(assertEqual(getUserRoleResponse('나연', 'something'), '나연님의 역할은 손님입니다.'));
    passedArray.push(assertEqual(getUserRoleResponse('정연', ''), '정연님의 역할은 손님입니다.'));
    passedArray.push(assertEqual(getUserRoleResponse('모모', null), '모모님의 역할은 손님입니다.'));
    passedArray.push(assertEqual(getUserRoleResponse('사나'), '사나님의 역할은 손님입니다.'));

    checkIfPassed(passedArray);
  });

program
  .command('1-2')
  .description('Level 1 - 2. 할인 쿠폰 적용하기')
  .action(async () => {
    const module = await import('./level-1/2-get-discounted-price.js')
    const { getDiscountedPrice } = module;
    console.log('Running test...');
    
    const passedArray = [];
    passedArray.push(assertEqual(getDiscountedPrice(1000, 20), 800));
    passedArray.push(assertEqual(getDiscountedPrice(700000, 30), 490000));
    passedArray.push(assertEqual(getDiscountedPrice(90000, 65), 31500));

    checkIfPassed(passedArray);
  });

program
  .command('1-3')
  .description('Level 1 - 3. 부가가치세 포함 가격 계산하기')
  .action(async () => {
    const module = await import('./level-1/3-get-price-not-working.js')
    const { getPriceNotWorking } = module;
    console.log('Running test...');
    
    const passedArray = [];
    passedArray.push(assertEqual(getPriceNotWorking(10000), 11000));
    passedArray.push(assertEqual(getPriceNotWorking(70000), 77000));
    passedArray.push(assertEqual(getPriceNotWorking(9000), 9900));
    passedArray.push(assertEqual(getPriceNotWorking('10000'), 11000));
    passedArray.push(assertEqual(getPriceNotWorking('70000'), 77000));
    passedArray.push(assertEqual(getPriceNotWorking('9000'), 9900));
    passedArray.push(assertEqual(getPriceNotWorking('10,000'), 11000));
    passedArray.push(assertEqual(getPriceNotWorking('70,000'), 77000));
    passedArray.push(assertEqual(getPriceNotWorking('9,000'), 9900));

    checkIfPassed(passedArray);
  });

program.parse(process.argv);