class Biblioteca {
    constructor(
        id_Biblioteca,
        nomeBiblioteca,
        cpf,
        nome
    ) {
        this.id_Biblioteca = id_Biblioteca;
        this.nomeBiblioteca = nomeBiblioteca;
        this.cpf = cpf;
        this.nome = nome;
    }
}


class Emprestimo {
    constructor(
        id_Emprestimo,
        dataEmprestimo,
        id_Livro
    ) {
        this.id_Emprestimo = id_Emprestimo;
        this.dataEmprestimo = dataEmprestimo;
        this.id_Livro = id_Livro;
    }

    apresentar() {
        console.log(
            'ID Empréstimo:', this.id_Emprestimo,
            'Data de Empréstimo:', this.dataEmprestimo,
            'ID Livro:', this.id_Livro
        );
    }
}


class Usuario extends Biblioteca {
    constructor(
        id_Usuario,
        matricula,
        nome,
        cpf
    ) {
        super(null, null, cpf, nome);

        this.id_Usuario = id_Usuario;
        this.matricula = matricula;
    }

    apresentar() {
        console.log(
            'ID Usuário:', this.id_Usuario,
            'Código Matrícula:', this.matricula,
            'Nome:', this.nome,
            'CPF:', this.cpf
        );
    }
}


class Funcionarios extends Biblioteca {
    constructor(
        id_Funcionario,
        matriculaFuncional,
        cargo,
        nome
    ) {
        super(null, null, null, nome);

        this.id_Funcionario = id_Funcionario;
        this.matriculaFuncional = matriculaFuncional;
        this.cargo = cargo;
    }

    apresentar() {
        console.log(
            'ID Funcionário:', this.id_Funcionario,
            'Código Matrícula Funcional:', this.matriculaFuncional,
            'Cargo:', this.cargo,
            'Nome:', this.nome
        );
    }
}


class Livros {
    constructor(
        id_Livro,
        titulo,
        isbn,
        anoPublicacao
    ) {
        this.id_Livro = id_Livro;
        this.titulo = titulo;
        this.isbn = isbn;
        this.anoPublicacao = anoPublicacao;
    }

    reservar() {
        console.log(
            'ID Livro:', this.id_Livro,
            'Titulo:', this.titulo,
            'ISBN:', this.isbn,
            'Ano de Publicação:', this.anoPublicacao
        );
    }
}


// USUÁRIO
const davi = new Usuario(
    '1',
    '9995',
    'Davi Malachias Cruz',
    '555.555.555-55'
);

davi.apresentar();


// FUNCIONÁRIO
const vasconcelos = new Funcionarios(
    '1',
    '99999',
    'Analista',
    'Giovanna Vasconcelos'
);

vasconcelos.apresentar();


// EMPRÉSTIMO
const emprestimo = new Emprestimo(
    '1',
    '31/08/2026',
    '233'
);

emprestimo.apresentar();


// LIVRO
const livro1 = new Livros(
    '1',
    'Livro para Crianças',
    '978-85-333-0227',
    '2026'
);

livro1.reservar();
