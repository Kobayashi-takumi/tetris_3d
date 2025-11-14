import { isInBounds, isValidBlockType } from '@/lib/utils/validators';

describe('isInBounds', () => {
  test('範囲内の座標はtrueを返す', () => {
    expect(isInBounds({ x: 0, y: 0, z: 0 })).toBe(true);
    expect(isInBounds({ x: 5, y: 5, z: 10 })).toBe(true);
    expect(isInBounds({ x: 9, y: 9, z: 19 })).toBe(true);
  });

  test('x座標が範囲外の場合はfalseを返す', () => {
    expect(isInBounds({ x: -1, y: 5, z: 10 })).toBe(false);
    expect(isInBounds({ x: 10, y: 5, z: 10 })).toBe(false);
  });

  test('y座標が範囲外の場合はfalseを返す', () => {
    expect(isInBounds({ x: 5, y: -1, z: 10 })).toBe(false);
    expect(isInBounds({ x: 5, y: 10, z: 10 })).toBe(false);
  });

  test('z座標が範囲外の場合はfalseを返す', () => {
    expect(isInBounds({ x: 5, y: 5, z: -1 })).toBe(false);
    expect(isInBounds({ x: 5, y: 5, z: 20 })).toBe(false);
  });

  test('複数の座標が範囲外の場合はfalseを返す', () => {
    expect(isInBounds({ x: -1, y: -1, z: -1 })).toBe(false);
    expect(isInBounds({ x: 10, y: 10, z: 20 })).toBe(false);
  });
});

describe('isValidBlockType', () => {
  test('有効なブロックタイプの場合はtrueを返す', () => {
    expect(isValidBlockType('I')).toBe(true);
    expect(isValidBlockType('L')).toBe(true);
    expect(isValidBlockType('T')).toBe(true);
    expect(isValidBlockType('O')).toBe(true);
    expect(isValidBlockType('Z')).toBe(true);
  });

  test('無効なブロックタイプの場合はfalseを返す', () => {
    expect(isValidBlockType('X')).toBe(false);
    expect(isValidBlockType('A')).toBe(false);
    expect(isValidBlockType('')).toBe(false);
    expect(isValidBlockType('II')).toBe(false);
    expect(isValidBlockType('i')).toBe(false); // 小文字は無効
  });
});
