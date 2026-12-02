import 'dotenv/config';
import { definePrismaConfig } from '@prisma/cli-engine';
import { defineConfig as ormConfig } from '@prisma/orm-sqlite/config';

export default definePrismaConfig({
  orm: ormConfig({
    contract: './prisma/contract.ts',
    db: {
      connection: '/Users/anastasiakava/fixer-ai/fixer-ai/dev.db',
    },
  }),
});
