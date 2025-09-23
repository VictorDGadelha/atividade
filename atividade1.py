maior_alutra = 0
menor_altura = 999
soma_altura = 0
qtde_alunos_masculino = 0
qtde_alunos_feminino = 0

for i in range(1, 16):
    print(f"Aluno {i}:")
    altura = float(input("Digite a altura (em metros): "))
    sexo = input("Digite o sexo (M/F): ").strip().upper()

    soma_altura += altura

    if altura > maior_alutra:
        maior_alutra = altura

    if altura < menor_altura:
        menor_altura = altura

    if sexo == 'M':
        qtde_alunos_masculino += 1
    elif sexo == 'F':
        qtde_alunos_feminino += 1
    else:
        print("Sexo inválido. Por favor, digite 'M' para masculino ou 'F' para feminino.")
        
        
if qtde_alunos_masculino > 0:
    media_altura_masculino = soma_altura / qtde_alunos_masculino    
else:
    media_altura_masculino = 0
    
    
print(f"\nMaior altura: {maior_alutra:.2f} metros")
print(f"Menor altura: {menor_altura:.2f} metros")
if qtde_alunos_masculino > 0:
    print(f"Média de altura dos alunos do sexo masculino: {media_altura_masculino:.2f} metros")
else:
    print("Não há alunos do sexo masculino para calcular a média de altura.")           
            
print(f"Quantidade de alunos do sexo feminino: {qtde_alunos_feminino}")     