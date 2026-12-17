interface RestrictedSyntax {
  readonly message: string;
  readonly selector: string;
}

export const RESTRICTED_SYNTAX: readonly RestrictedSyntax[] = [
  // delete
  {
    selector: "UnaryExpression[operator='delete']",
    message:
      'Prefer destructuring, `Map`s, or setting a property to `undefined` over `delete`.',
  },

  // document.write, document.writeln
  {
    message: 'Avoid `document.write` and `document.writeln`.',
    selector:
      "CallExpression[callee.object.name='document'][callee.property.name=/^write(ln)?$/]",
  },

  // for...in
  {
    selector: 'ForInStatement',
    message:
      'Prefer `for...of`, `Object.entries`, or `Object.keys` over `for...in`.',
  },

  // innerHTML, outerHTML
  {
    message:
      'Prefer `textContent` or a sanitizer over `innerHTML` or `outerHTML`.',
    selector:
      'AssignmentExpression > MemberExpression.left[property.name=/^(inner|outer)HTML$/]',
  },

  // let
  {
    message: 'Prefer `const` over `let`.',
    selector: "VariableDeclaration[kind='let']",
  },

  // Object.setPrototypeOf
  {
    message: 'Prefer `Object.create` over `Object.setPrototypeOf`.',
    selector:
      "CallExpression[callee.object.name='Object'][callee.property.name='setPrototypeOf']",
  },

  // prototype
  {
    message: 'Do not modify prototypes.',
    selector: [
      "AssignmentExpression > MemberExpression.left[property.name='prototype']",
      "AssignmentExpression > MemberExpression.left[property.value='prototype']",
      "AssignmentExpression > MemberExpression.left > MemberExpression.object[property.name='prototype']",
      "AssignmentExpression > MemberExpression.left > MemberExpression.object[property.value='prototype']",
    ].join(', '),
  },

  // postMessage
  {
    message: 'Specify an explicit `targetOrigin` for `postMessage`.',
    selector:
      "CallExpression[callee.property.name='postMessage'][arguments.1.value='*']",
  },

  // RegExp
  {
    message: 'Avoid dynamic RegExp.',
    selector:
      ":matches(NewExpression, CallExpression)[callee.name='RegExp'][arguments.0.type!='Literal']",
  },
];
