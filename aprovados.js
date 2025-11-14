const alunos = [
    { nome: 'João', nota: 7.5 },
    { nome: 'Maria', nota: 5.2 },
    { nome: 'Pedro', nota: 6.0 },
    { nome: 'Ana', nota: 5.5 },
    { nome: 'Lucas', nota: 9.0 }
]

const aprovados = alunos.filter(aluno => aluno.nota >= 6)

console.log(aprovados)