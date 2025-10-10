aulas = int(input("Digite o número total de aulas do semestre: "))
faltas = int(input("Digite o número de faltas do aluno: "))
p1 = float(input("Digite a nota da P1: "))
p2 = float(input("Digite a nota da P2: "))


frequencia = ((aulas - faltas) / aulas) * 100
media = (p1 + p2) / 2


if frequencia < 75:
    situacao = "Reprovado por faltas"
else:
    
    if media >= 7:
        situacao = "Aprovado"
    elif 5 <= media < 7:
        print("\nO aluno está de recuperação!")
        rec = float(input("Digite a nota da recuperação: "))
        media_final = (media + rec) / 2
        if media_final >= 5:
            situacao = "Aprovado após recuperação"
        else:
            situacao = "Reprovado após recuperação"
    else:
        situacao = "Reprovado por nota"

print("\n===== RESULTADO FINAL =====")
print(f"Número de aulas do semestre: {aulas}")
print(f"Número de faltas do aluno: {faltas}")
print(f"Percentual de presença do aluno: {frequencia:.2f}%")
print(f"Primeira nota (P1): {p1}")
print(f"Segunda nota (P2): {p2}")


if 5 <= media < 7 and frequencia >= 75:
    print(f"Nota complementar (recuperação): {rec}")
    
print(f"Situação final do aluno: {situacao}")
