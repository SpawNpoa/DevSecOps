# 📚 Documentação do Projeto DevSecOps

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura](#arquitetura)
3. [Pipeline CI/CD](#pipeline-cicd)
4. [Containerização](#containerização)
5. [Orquestração Kubernetes](#orquestração-kubernetes)
6. [Infraestrutura como Código](#infraestrutura-como-código)
7. [Monitoramento](#monitoramento)
8. [Segurança](#segurança)
9. [Guia de Execução](#guia-de-execução)
10. [Troubleshooting](#troubleshooting)

## 🎯 Visão Geral

Este projeto demonstra uma implementação completa de práticas DevSecOps, integrando desenvolvimento, segurança e operações em um pipeline automatizado. O objetivo é criar um ambiente de produção seguro, escalável e monitorado.

### Objetivos

- ✅ Automatizar o processo de build, teste e deploy
- ✅ Implementar segurança desde o desenvolvimento
- ✅ Containerizar a aplicação com Docker
- ✅ Orquestrar com Kubernetes
- ✅ Monitorar com Prometheus e Grafana
- ✅ Gerenciar infraestrutura com Terraform
- ✅ Implementar CI/CD com GitHub Actions

### Tecnologias Utilizadas

| Componente | Tecnologia | Versão |
|------------|------------|---------|
| Aplicação | Node.js | 18.x |
| Container | Docker | 24.x |
| Orquestração | Kubernetes | 1.28 |
| CI/CD | GitHub Actions | - |
| IaC | Terraform | 1.5.x |
| Monitoramento | Prometheus + Grafana | - |
| Segurança | Trivy | - |

## 🏗️ Arquitetura

### Diagrama da Arquitetura

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   GitHub Repo   │    │  GitHub Actions │    │   Container     │
│                 │───▶│   CI/CD Pipeline│───▶│   Registry      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Terraform     │    │   Kubernetes    │    │   Monitoring    │
│   Infrastructure│◀───│   Cluster       │◀───│   Stack         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Application   │    │   Load Balancer │    │   Users         │
│   Pods          │◀───│   (ALB/NLB)     │◀───│                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Componentes Principais

1. **Aplicação Node.js**: Servidor Express com endpoints de health check e métricas
2. **Docker**: Containerização com multi-stage build e configurações de segurança
3. **Kubernetes**: Orquestração com Deployment, Service e Ingress
4. **Terraform**: Infraestrutura como código para AWS (EKS, VPC, etc.)
5. **GitHub Actions**: Pipeline CI/CD automatizado
6. **Prometheus/Grafana**: Monitoramento e visualização
7. **Trivy**: Análise de vulnerabilidades

## 🔄 Pipeline CI/CD

### Fluxograma do Pipeline

```mermaid
graph TD
    A[Push/PR] --> B[Checkout Code]
    B --> C[Install Dependencies]
    C --> D[Run Linting]
    D --> E[Run Tests]
    E --> F[Security Scan]
    F --> G[Build Docker Image]
    G --> H[Push to Registry]
    H --> I{CI Success?}
    I -->|Yes| J[Terraform Validate]
    I -->|No| K[Fail Pipeline]
    J --> L[Terraform Apply]
    L --> M[Deploy to K8s]
    M --> N[Health Check]
    N --> O{Deploy Success?}
    O -->|Yes| P[Success]
    O -->|No| Q[Rollback]
```

### Etapas do CI

1. **Checkout**: Clona o repositório
2. **Setup Node.js**: Configura ambiente Node.js 18
3. **Install Dependencies**: Instala dependências com `npm ci`
4. **Linting**: Executa ESLint para verificar qualidade do código
5. **Tests**: Executa testes unitários com Jest
6. **Security Scan**: Analisa vulnerabilidades com Trivy
7. **Build**: Constrói imagem Docker
8. **Push**: Envia imagem para GitHub Container Registry

### Etapas do CD

1. **Terraform Init**: Inicializa Terraform
2. **Terraform Validate**: Valida configurações
3. **Terraform Plan**: Gera plano de execução
4. **Terraform Apply**: Aplica mudanças na infraestrutura
5. **Kubernetes Deploy**: Deploy da aplicação
6. **Health Check**: Verifica se a aplicação está funcionando
7. **Rollback**: Em caso de falha, reverte para versão anterior

## 🐳 Containerização

### Dockerfile

O Dockerfile utiliza multi-stage build para otimização:

```dockerfile
# Stage 1: Builder
FROM node:18-alpine AS builder
# Instala dependências

# Stage 2: Production
FROM node:18-alpine AS production
# Copia apenas o necessário
```

### Configurações de Segurança

- ✅ Usuário não-root (UID 1001)
- ✅ Read-only filesystem
- ✅ Sem privilégios de escalação
- ✅ Health checks configurados
- ✅ Imagem base Alpine (menor superfície de ataque)

### Docker Compose

Inclui:
- Aplicação principal
- Prometheus para monitoramento
- Grafana para visualização
- MySQL (opcional)

## ☸️ Orquestração Kubernetes

### Manifestos

1. **Namespace**: Isolamento do projeto
2. **ConfigMap**: Configurações da aplicação
3. **Secret**: Dados sensíveis
4. **Deployment**: Configuração da aplicação
5. **Service**: Exposição da aplicação
6. **Ingress**: Roteamento de tráfego

### Configurações de Segurança

- ✅ Pod Security Standards
- ✅ Network Policies
- ✅ RBAC configurado
- ✅ Secrets gerenciados
- ✅ Resource limits definidos

### Recursos

- **Replicas**: 3 (alta disponibilidade)
- **Strategy**: RollingUpdate
- **Health Checks**: Liveness e Readiness probes
- **Resource Limits**: CPU e memória definidos

## 🏗️ Infraestrutura como Código

### Terraform

#### Recursos Criados

1. **VPC**: Rede virtual privada
2. **Subnets**: Sub-redes públicas e privadas
3. **EKS Cluster**: Cluster Kubernetes gerenciado
4. **Node Groups**: Grupos de nós worker
5. **Load Balancer**: Balanceador de carga
6. **S3 Bucket**: Armazenamento para logs
7. **Security Groups**: Grupos de segurança

#### Variáveis

```hcl
variable "aws_region" {
  default = "us-east-1"
}

variable "environment" {
  default = "production"
}

variable "cluster_name" {
  default = "devsecops-cluster"
}
```

### Backend

Estado do Terraform armazenado no S3:
- Bucket: `devsecops-terraform-state`
- Key: `prod/terraform.tfstate`
- Region: `us-east-1`

## 📊 Monitoramento

### Prometheus

#### Métricas Coletadas

- **Aplicação**: HTTP requests, response time, errors
- **Sistema**: CPU, memória, disco
- **Kubernetes**: Pods, nodes, services
- **Custom**: Métricas específicas da aplicação

#### Configuração

```yaml
scrape_configs:
  - job_name: 'devsecops-app'
    static_configs:
      - targets: ['devsecops-app:3000']
    metrics_path: '/metrics'
```

### Grafana

#### Dashboards

1. **Application Health**: Status da aplicação
2. **HTTP Metrics**: Requests, response time
3. **System Metrics**: CPU, memória, disco
4. **Error Rate**: Taxa de erros
5. **Custom Metrics**: Métricas específicas

#### Configuração

- **Datasource**: Prometheus
- **Refresh**: 30s
- **Theme**: Dark
- **Timezone**: Browser

## 🔒 Segurança

### Implementações

1. **Análise de Vulnerabilidades**
   - Trivy para código e imagens
   - Integração com GitHub Security
   - Escaneamento contínuo

2. **Secrets Management**
   - GitHub Secrets para credenciais
   - Kubernetes Secrets para dados sensíveis
   - Rotação automática

3. **Network Security**
   - Security Groups configurados
   - Network Policies no Kubernetes
   - TLS/SSL habilitado

4. **Container Security**
   - Imagens base atualizadas
   - Usuário não-root
   - Read-only filesystem
   - Sem privilégios desnecessários

### Boas Práticas

- ✅ Princípio do menor privilégio
- ✅ Defesa em profundidade
- ✅ Monitoramento contínuo
- ✅ Auditoria de acesso
- ✅ Atualizações regulares

## 🚀 Guia de Execução

### Pré-requisitos

1. **Ferramentas Locais**
   ```bash
   # Docker
   docker --version
   
   # kubectl
   kubectl version --client
   
   # Terraform
   terraform --version
   
   # Node.js
   node --version
   ```

2. **Contas e Credenciais**
   - GitHub account
   - AWS account
   - Docker Hub ou GitHub Container Registry

### Execução Local

1. **Clone o Repositório**
   ```bash
   git clone https://github.com/seu-usuario/DevSecOps.git
   cd DevSecOps
   ```

2. **Execute com Docker Compose**
   ```bash
   cd docker
   docker-compose up -d
   ```

3. **Acesse a Aplicação**
   - App: http://localhost:3000
   - Grafana: http://localhost:3001 (admin/admin123)
   - Prometheus: http://localhost:9090

### Deploy em Produção

1. **Configure Secrets no GitHub**
   ```
   AWS_ACCESS_KEY_ID
   AWS_SECRET_ACCESS_KEY
   AWS_REGION
   ```

2. **Faça Push para Main**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Monitore o Pipeline**
   - Acesse: GitHub > Actions
   - Verifique cada etapa do CI/CD

### Verificação

1. **Health Check**
   ```bash
   curl http://your-domain/health
   ```

2. **Métricas**
   ```bash
   curl http://your-domain/metrics
   ```

3. **Kubernetes**
   ```bash
   kubectl get pods -n devsecops
   kubectl get services -n devsecops
   ```

## 🔧 Troubleshooting

### Problemas Comuns

#### 1. Pipeline CI Falha

**Sintoma**: GitHub Actions falha no teste ou linting

**Solução**:
```bash
# Execute localmente
cd app
npm install
npm run lint
npm test
```

#### 2. Container não Inicia

**Sintoma**: Docker container para com erro

**Solução**:
```bash
# Verifique logs
docker logs devsecops-app

# Verifique configuração
docker-compose config
```

#### 3. Kubernetes Pod não Ready

**Sintoma**: Pods ficam em estado Pending ou CrashLoopBackOff

**Solução**:
```bash
# Verifique eventos
kubectl describe pod <pod-name> -n devsecops

# Verifique logs
kubectl logs <pod-name> -n devsecops
```

#### 4. Terraform Apply Falha

**Sintoma**: Erro ao aplicar infraestrutura

**Solução**:
```bash
# Verifique credenciais AWS
aws sts get-caller-identity

# Valide configuração
terraform validate
terraform plan
```

### Logs e Debugging

#### Aplicação
```bash
# Docker
docker logs devsecops-app

# Kubernetes
kubectl logs -f deployment/devsecops-app -n devsecops
```

#### Kubernetes
```bash
# Eventos do cluster
kubectl get events -n devsecops

# Status dos recursos
kubectl get all -n devsecops
```

#### Terraform
```bash
# Logs detalhados
export TF_LOG=DEBUG
terraform apply
```

## 📈 Próximos Passos

### Melhorias Sugeridas

1. **Monitoramento Avançado**
   - Implementar AlertManager
   - Adicionar métricas customizadas
   - Configurar alertas proativos

2. **Segurança**
   - Implementar OPA (Open Policy Agent)
   - Adicionar scanning de compliance
   - Configurar WAF

3. **Performance**
   - Implementar cache (Redis)
   - Otimizar imagens Docker
   - Configurar CDN

4. **Observabilidade**
   - Implementar distributed tracing
   - Adicionar logging centralizado
   - Configurar APM

### Expansão

1. **Multi-ambiente**
   - Staging environment
   - Development environment
   - Disaster recovery

2. **Microserviços**
   - API Gateway
   - Service Mesh
   - Event-driven architecture

3. **Automação**
   - Auto-scaling
   - Auto-healing
   - Chaos engineering

---

## 📞 Suporte

Para dúvidas ou problemas:

- 📧 Email: devsecops@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/seu-usuario/DevSecOps/issues)
- 📖 Wiki: [GitHub Wiki](https://github.com/seu-usuario/DevSecOps/wiki)

---

**Última atualização**: Agosto 2025  
**Versão**: 1.0.0  
**Autor**: DevSecOps Team
