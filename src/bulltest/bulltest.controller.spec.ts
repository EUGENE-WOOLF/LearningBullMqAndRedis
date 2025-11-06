import { Test, TestingModule } from '@nestjs/testing';
import { BulltestController } from './bulltest.controller';

describe('BulltestController', () => {
  let controller: BulltestController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BulltestController],
    }).compile();

    controller = module.get<BulltestController>(BulltestController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
