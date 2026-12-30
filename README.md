# API de Ingressos para Eventos

API para reserva de ingressos, criada para praticar SOLID, testes, Docker e filas.

## Tecnologias

- TypeScript e Node.js
- PostgreSQL
- Redis com BullMQ
- Docker Compose
- Vitest

## RFs (Requisitos funcionais)

- [ ] Deve ser possível se cadastrar;
- [ ] Deve ser possível se autenticar;
- [ ] Deve ser possível obter o perfil do usuário logado;
- [ ] Deve ser possível o admin cadastrar um evento;
- [ ] Deve ser possível listar os próximos eventos;
- [ ] Deve ser possível buscar eventos pelo nome;
- [ ] Deve ser possível reservar um ingresso;
- [ ] Deve ser possível confirmar uma reserva;
- [ ] Deve ser possível cancelar uma reserva;
- [ ] Deve ser possível obter o histórico de reservas do usuário;
- [ ] Deve ser possível o admin ver a quantidade de vagas ocupadas de um evento.

## RNs (Regras de negócio)

- [ ] O usuário não deve poder se cadastrar com um e-mail duplicado;
- [ ] Apenas administradores podem cadastrar eventos e ver a ocupação;
- [ ] Não deve ser possível criar um evento com data no passado ou capacidade menor que 1;
- [ ] Não deve ser possível reservar um evento que já começou;
- [ ] Não deve ser possível reservar um evento lotado;
- [ ] O usuário não pode ter duas reservas ativas (pendente ou confirmada) para o mesmo evento;
- [ ] A reserva começa como pendente e só pode ser confirmada em até 15 minutos;
- [ ] A reserva não confirmada nesse prazo expira e libera a vaga;
- [ ] O usuário só pode confirmar ou cancelar as próprias reservas;
- [ ] Não deve ser possível cancelar uma reserva a menos de 24 horas do evento.

## RNFs (Requisitos não funcionais)

- [ ] A senha do usuário precisa estar criptografada;
- [ ] Os dados precisam estar persistidos em um banco PostgreSQL;
- [ ] Todas as listas precisam estar paginadas com 20 itens por página;
- [ ] O usuário deve ser identificado por um JWT;
- [ ] E-mails de confirmação devem ser enviados por uma fila (Redis), fora da requisição;
- [ ] A expiração de reservas deve ser feita por um job com atraso;
- [ ] Jobs com falha devem ser tentados novamente, no máximo 3 vezes;
- [ ] Reservas simultâneas não podem ultrapassar a capacidade do evento;
- [ ] API, worker, PostgreSQL e Redis devem subir com Docker Compose;
- [ ] A aplicação deve ter testes unitários e E2E.
