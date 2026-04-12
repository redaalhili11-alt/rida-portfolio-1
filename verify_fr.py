import os
en_size = os.path.getsize('index.html')
fr_exists = os.path.exists('index-fr.html')
fr_size = os.path.getsize('index-fr.html') if fr_exists else 0
print('index.html: {} bytes'.format(en_size))
print('index-fr.html exists: {}, size: {} bytes'.format(fr_exists, fr_size))

with open('index.html', 'r', encoding='utf-8') as f:
    en = f.read()
print('EN switcher found:', 'index-fr.html' in en)

if fr_exists:
    with open('index-fr.html', 'r', encoding='utf-8') as f:
        fr = f.read()
    print('FR active found:', 'font-extrabold">FR</span>' in fr)
    print('Bonjour found:', 'Bonjour' in fr)
    print('Entrons found:', 'Entrons en Contact' in fr)
    print('Competences found:', 'Comp' in fr and 'tences' in fr)
    print('Ingenieur found:', 'Ing' in fr and 'nieur' in fr)
