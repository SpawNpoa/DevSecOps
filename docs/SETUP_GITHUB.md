# 🚀 Configuração do Repositório GitHub

## 📋 Passos para Conectar ao GitHub

### 1. Criar Repositório no GitHub

1. Acesse [GitHub.com](https://github.com)
2. Clique em "New repository"
3. Configure:
   - **Repository name**: `DevSecOps`
   - **Description**: `Projeto completo demonstrando práticas DevSecOps`
   - **Visibility**: Public ou Private (sua escolha)
   - **Initialize with**: ❌ Não marque nenhuma opção
4. Clique em "Create repository"

### 2. Conectar Repositório Local ao GitHub

```bash
# Adicione o remote origin (substitua SEU_USUARIO pelo seu username)
git remote add origin https://github.com/SEU_USUARIO/DevSecOps.git

# Renomeie a branch principal para main (padrão atual)
git branch -M main

# Faça o push inicial
git push -u origin main
```

### 3. Configurar GitHub Secrets

Para que o pipeline CI/CD funcione, configure os seguintes secrets:

1. Vá para seu repositório no GitHub
2. Clique em **Settings** > **Secrets and variables** > **Actions**
3. Clique em **New repository secret**
4. Adicione os seguintes secrets:

#### Secrets Obrigatórios

| Nome | Descrição | Exemplo |
|------|-----------|---------|
| `AWS_ACCESS_KEY_ID` | AWS Access Key ID | `AKIAIOSFODNN7EXAMPLE` |
| `AWS_SECRET_ACCESS_KEY` | AWS Secret Access Key | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` |
| `AWS_REGION` | Região AWS | `us-east-1` |

#### Secrets Opcionais

| Nome | Descrição | Exemplo |
|------|-----------|---------|
| `DOCKER_USERNAME` | Username do Docker Hub | `seu-usuario` |
| `DOCKER_PASSWORD` | Password do Docker Hub | `sua-senha` |

### 4. Configurar AWS (Opcional)

Se você quiser usar AWS para deploy:

1. **Criar conta AWS** (se não tiver)
2. **Criar usuário IAM**:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": [
           "eks:*",
           "ec2:*",
           "iam:*",
           "s3:*",
           "vpc:*"
         ],
         "Resource": "*"
       }
     ]
   }
   ```
3. **Gerar Access Keys**
4. **Configurar no GitHub Secrets**

### 5. Testar o Pipeline

1. Faça uma pequena alteração no código
2. Commit e push:
   ```bash
   git add .
   git commit -m "Teste do pipeline CI/CD"
   git push origin main
   ```
3. Vá para **Actions** no GitHub
4. Monitore a execução do pipeline

### 6. Verificar Funcionamento

#### Local (Docker Compose)
```bash
cd docker
docker-compose up -d
```

Acesse:
- **Aplicação**: http://localhost:3000
- **Grafana**: http://localhost:3001 (admin/admin123)
- **Prometheus**: http://localhost:9090

#### Kubernetes Local (Minikube)
```bash
# Instalar Minikube (se não tiver)
# Windows: choco install minikube
# macOS: brew install minikube

# Iniciar cluster
minikube start

# Aplicar manifestos
kubectl apply -f k8s/

# Verificar status
kubectl get all -n devsecops
```

### 7. Próximos Passos

1. **Personalizar Configurações**:
   - Editar `infra/variables.tf` para suas configurações AWS
   - Atualizar domínio em `k8s/ingress.yaml`
   - Modificar configurações do Prometheus/Grafana

2. **Adicionar Funcionalidades**:
   - Implementar mais endpoints na aplicação
   - Adicionar testes unitários
   - Configurar alertas no Prometheus

3. **Monitoramento**:
   - Configurar AlertManager
   - Adicionar dashboards customizados
   - Implementar logging centralizado

### 8. Troubleshooting

#### Erro: "Repository not found"
- Verifique se o URL do remote está correto
- Confirme se o repositório existe no GitHub

#### Erro: "Permission denied"
- Verifique suas credenciais GitHub
- Configure SSH keys se necessário

#### Pipeline falha no build
- Verifique se todos os secrets estão configurados
- Confirme se as credenciais AWS são válidas

#### Container não inicia
- Verifique logs: `docker logs devsecops-app`
- Confirme se a porta 3000 está disponível

### 9. Recursos Úteis

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Docker Documentation](https://docs.docker.com/)

---

**🎉 Parabéns! Seu projeto DevSecOps está configurado e pronto para uso!**
