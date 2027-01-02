const SELECT_ORIGINS_USER_ID_FROM_PROJECTS = `
  SELECT \`origins\`, \`userId\`
  FROM \`projects\`
  WHERE \`projectId\` = ?;
`;

const SELECT_PERMISSION_FROM_KEYS = `
  SELECT \`permission\`
  FROM \`keys\`
  WHERE \`key\` = ?
  AND \`projectId\` = ?;
`;

const SELECT_USER_ID_FROM_PROJECTS = `
  SELECT \`userId\`
  FROM \`projects\`
  WHERE \`projectId\` = ?;
`;

export { SELECT_ORIGINS_USER_ID_FROM_PROJECTS, SELECT_PERMISSION_FROM_KEYS, SELECT_USER_ID_FROM_PROJECTS };
