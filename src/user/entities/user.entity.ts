import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
// Esta classe representa a tabela 'User' no banco de dados
export class User {
  @PrimaryGeneratedColumn()
  // ID único do usuário (gerado automaticamente)
  id: number;

  @Column()
  // Nome completo do usuário
  name: string;

  @Column({ unique: true })
  // Nome de usuário (não pode repetir)
  username: string;

  @Column({ unique: true })
  // E-mail do usuário (também único)
  email: string;

  @Column()
  // Senha do usuário (será criptografada)
  password: string;
}
