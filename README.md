## Sobre o Projeto

CinemaXM é um aplicativo mobile desenvolvido em React Native que permite aos usuários comprar ingressos de cinema, reservar assentos e gerenciar suas reservas de forma simples e intuitiva. O aplicativo oferece uma experiência completa de cinema na palma da mão.

## Funcionalidades Principais

### Para Clientes
- **Compra de Ingressos**: Compre ingressos para filmes em cartaz
- **Seleção de Assentos**: Escolha seus assentos preferidos com mapa visual interativo
- **Catálogo de Filmes**: Navegue por filmes em cartaz com sinopse, trailer e informações
- **Múltiplas Unidades**: Selecione a unidade (cinema) mais próxima de você
- **Sessões Disponíveis**: Veja horários e tipos de sessão (2D, 3D, IMAX)
- **Pagamento Seguro**: Múltiplos métodos de pagamento disponíveis
- **Histórico de Reservas**: Acompanhe suas reservas passadas e futuras
- **Ingressos Digitais**: Acesse seus ingressos diretamente pelo app
- **Perfil Personalizável**: Gerencie suas informações pessoais

### Para Funcionários/Administradores
- **Validação de Ingressos**: Valide ingressos digitais
- **Dashboard**: Visualize estatísticas e relatórios
- **Gerenciamento de Filmes**: Adicione e edite filmes em cartaz
- **Gerenciamento de Sessões**: Crie e gerencie sessões
- **Confirmação de Pagamentos**: Confirme pagamentos pendentes

## Tipos de Assentos

O sistema suporta três tipos diferentes de assentos:

1. **Normal** - Assento padrão (sem custo adicional)
2. **Premium** - Assento com melhor visibilidade (+5.00 AOA)
3. **Acessibilidade** - Assento adaptado para pessoas com necessidades especiais

## Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **React Navigation** - Navegação entre telas
- **Axios** - Cliente HTTP para comunicação com backend
- **AsyncStorage** - Armazenamento local de dados
- **React Native Paper** / **NativeBase** - Componentes UI
- **Formik** - Gerenciamento de formulários
- **Yup** - Validação de schemas

## Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (v14 ou superior)
- [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

Para testar o aplicativo:
- **Android**: [Android Studio](https://developer.android.com/studio) ou dispositivo físico
- **iOS**: [Xcode](https://developer.apple.com/xcode/) (apenas no macOS) ou dispositivo físico

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/cinemaxm-app.git
cd cinemaxm-app
```

### 2. Instale as dependências

```bash
npm install
# ou
yarn install
```

```

### 3. Inicie o projeto

```bash
npx expo start
# ou
yarn expo start
```

### 4. Execute no dispositivo ou emulador

- **Android**: Pressione `a` no terminal ou escaneie o QR code com o app Expo Go
- **iOS**: Pressione `i` no terminal ou escaneie o QR code com a câmera do iPhone
- **Web**: Pressione `w` no terminal

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
