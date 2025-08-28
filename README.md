# 🚀 Projeto DevSecOps

## 📋 Visão Geral

Este projeto demonstra uma implementação completa de práticas DevSecOps, incluindo CI/CD, containerização, orquestração com Kubernetes, infraestrutura como código (IaC) com Terraform, monitoramento e segurança integrada.

## 🏗️ Arquitetura

### Componentes Principais

- **Aplicação**: Node.js Hello World simples
- **Containerização**: Docker com Dockerfile e docker-compose.yml
- **CI/CD**: GitHub Actions com pipeline automatizado
- **Orquestração**: Kubernetes (Deployment e Service)
- **Infraestrutura**: Terraform para AWS
- **Monitoramento**: Prometheus e Grafana
- **Segurança**: Trivy para análise de vulnerabilidades

### Estrutura do Projeto

```
DevSecOps/
├── app/                    # Código da aplicação Node.js
├── docker/                 # Dockerfile e docker-compose.yml
├── .github/workflows/      # Pipelines CI/CD
├── k8s/                   # Manifestos Kubernetes
├── infra/                 # Scripts Terraform
├── monitoring/            # Configurações Prometheus/Grafana
└── docs/                  # Documentação completa
```

## 🔄 Pipeline CI/CD

### Continuous Integration (CI)
- **Trigger**: Push e Pull Requests na branch main
- **Etapas**:
  1. Checkout do código
  2. Instalação de dependências
  3. Execução de testes unitários
  4. Linting (ESLint)
  5. Análise de segurança (Trivy)
  6. Build do container Docker

### Continuous Deployment (CD)
- **Trigger**: CI bem-sucedido na branch main
- **Etapas**:
  1. Validação do Terraform
  2. Aplicação da infraestrutura
  3. Deploy da aplicação
  4. Verificação de saúde

## 🐳 Containerização

### Dockerfile
- Base: `node:18-alpine`
- Multi-stage build para otimização
- Configuração de segurança
- Logs estruturados

### Docker Compose
- Aplicação principal
- Banco de dados (opcional)
- Rede isolada
- Volumes persistentes

## ☸️ Orquestração Kubernetes

### Manifestos
- **Deployment**: Configuração da aplicação
- **Service**: Exposição da aplicação
- **ConfigMap**: Configurações
- **Secret**: Dados sensíveis

### Recursos
- Replicas: 3
- Resource limits definidos
- Health checks configurados
- Rolling updates

## 🏗️ Infraestrutura como Código

### Terraform
- **Provedor**: AWS
- **Recursos**:
  - VPC e Subnets
  - EKS Cluster
  - Load Balancer
  - RDS (opcional)
  - S3 para logs

### Variáveis
- Configurações por ambiente
- Secrets via GitHub Actions
- Tags padronizadas

## 📊 Monitoramento e Observabilidade

### Prometheus
- Métricas da aplicação
- Métricas do sistema
- Alertas configurados

### Grafana
- Dashboards personalizados
- Visualizações em tempo real
- Alertas e notificações

### Logs
- Estruturação com JSON
- Centralização
- Retenção configurada

## 🔒 Segurança

### Implementações
- Análise de vulnerabilidades (Trivy)
- Secrets gerenciados
- RBAC configurado
- Network policies
- Pod Security Standards

### Boas Práticas
- Imagens base atualizadas
- Escaneamento contínuo
- Rotação de credenciais
- Auditoria de acesso

## 🚀 Como Executar

### Pré-requisitos
- Docker Desktop
- kubectl
- Terraform
- Node.js 18+

### Execução Local
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/DevSecOps.git
cd DevSecOps

# Execute com Docker Compose
docker-compose up -d

# Ou execute com Kubernetes local
kubectl apply -f k8s/
```

### Deploy em Produção
1. Configure os secrets no GitHub
2. Faça push para a branch main
3. O pipeline executará automaticamente

## 📚 Documentação

Consulte a pasta `/docs` para:
- Guia detalhado de implementação
- Fluxogramas do pipeline
- Screenshots e demonstrações
- Troubleshooting

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma feature branch
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Consulte a documentação em `/docs`
- Entre em contato com a equipe

---

**Desenvolvido com ❤️ seguindo as melhores práticas de DevSecOps**
