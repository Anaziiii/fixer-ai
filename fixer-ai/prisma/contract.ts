import { defineContract, now } from '@prisma/orm-sqlite/contract-builder';

export const contract = defineContract({}, ({ field, model, rel, gen, type }) => {
  const User = model('User', {
    fields: {
      id: field.column(type.String()).id().onCreate(gen.uuid(7)),
      email: field.column(type.String()).unique(),
      name: field.column(type.String()).optional(),
      createdAt: field.column(type.DateTime()).default(now()).onCreate(gen.now()),
    },
  });

  const Salary = model('Salary', {
    fields: {
      id: field.column(type.String()).id().onCreate(gen.uuid(7)),
      amount: field.column(type.Int()),
      userId: field.column(type.String()),
    },
  });

  const Image = model('Image', {
    fields: {
      id: field.column(type.String()).id().onCreate(gen.uuid(7)),
      filePath: field.column(type.String()),
      mimeType: field.column(type.String()),
      aiSummary: field.column(type.String()).optional(),
      userId: field.column(type.String()),
      createdAt: field.column(type.DateTime()).default(now()).onCreate(gen.now()),
    },
  });

  return {
    models: {
      User: User.relations({
        salaries: rel.hasMany(Salary, { by: 'userId' }),
        images: rel.hasMany(Image, { by: 'userId' }),
      }),
      Salary: Salary.relations({
        user: rel.belongsTo(User, { from: 'userId', to: 'id' }),
      }),
      Image: Image.relations({
        user: rel.belongsTo(User, { from: 'userId', to: 'id' }),
      }),
    },
  };
});