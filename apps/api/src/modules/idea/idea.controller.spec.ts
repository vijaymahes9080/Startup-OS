import { Test, TestingModule } from '@nestjs/testing';
import { IdeaController } from './idea.controller.js';
import { AgentsService } from '../../agents/agents.service.js';

describe('IdeaController', () => {
  let controller: IdeaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdeaController],
      providers: [
        {
          provide: AgentsService,
          useValue: {
            context: () => ({ llm: { enabled: false } }),
            orchestrator: {
              run: async () => ({
                ideaScore: 82,
                uniquenessScore: 78,
                feasibilityScore: 85,
                businessPotential: 83,
                missingEvidence: ['Customer willingness to pay'],
                problem: 'Fragmented startup workflow',
                marketSizeEstimate: '$50B Global TAM',
                targetCustomers: ['Early stage founders'],
                painPoints: ['Lack of automated intelligence'],
                existingSolutions: ['Manual spreadsheets'],
                risks: ['Market adoption inertia'],
                validationExperiments: ['Landing page smoke test'],
              }),
            },
          },
        },
      ],
    }).compile();

    controller = module.get<IdeaController>(IdeaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should validate an idea pitch', async () => {
    const res = await controller.validate({ idea: 'AI platform for founders' });
    expect(res).toBeDefined();
    expect(res.ideaScore).toBe(82);
    expect(res.missingEvidence).toContain('Customer willingness to pay');
  });
});
