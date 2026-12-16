# TaskFlow - repozytorium demo do webinaru "Claude dla zaawansowanych"

Prosta lista zadań w czystym HTML, CSS i JavaScript. Bez instalowania czegokolwiek, bez builda.

## Jak uruchomić

Otwórz plik `index.html` w przeglądarce (dwuklik). To wszystko.

## Instrukcja użytkownika

### Dodawanie zadania
Wpisz treść w pole „Co masz dziś do zrobienia?” i kliknij **Dodaj** (albo naciśnij Enter). Puste zadania nie są dodawane, a treść może mieć maksymalnie 120 znaków.

### Oznaczanie jako zrobione
Zaznacz pole wyboru obok zadania. Zrobione zadanie zostaje przekreślone. Ponowne kliknięcie przywraca je do aktywnych.

### Usuwanie zadań
- Kliknij **×** przy zadaniu, aby usunąć jedno zadanie.
- Kliknij **Usuń zrobione** w stopce, aby jednym ruchem usunąć wszystkie zrobione zadania.

### Filtrowanie listy
Nad listą są trzy filtry:
- **Wszystkie** pokazuje całą listę,
- **Aktywne** pokazuje tylko zadania do zrobienia,
- **Zrobione** pokazuje tylko zadania odhaczone.

Filtr zmienia tylko widok. Zadania ukryte przez filtr nie znikają. Po odświeżeniu strony lista wraca do widoku **Wszystkie**.

### Tryb ciemny
Użyj przełącznika trybu ciemnego, aby zmienić jasny wygląd na ciemny i z powrotem. Wybór jest zapamiętywany w przeglądarce, więc zostaje po odświeżeniu strony.

### Licznik zadań
W stopce widać, ile zadań zostało do zrobienia.

### Gdzie są zapisane dane
Zadania (i wybrany tryb wyglądu) są zapisywane w pamięci przeglądarki (`localStorage`). Nie trzeba konta ani serwera, ale dane są widoczne tylko w tej przeglądarce, na tym komputerze. Wyczyszczenie danych przeglądarki usuwa listę. Przy pierwszym uruchomieniu aplikacja pokazuje trzy przykładowe zadania.

## Struktura

- `index.html` - struktura strony
- `styles.css` - wygląd
- `app.js` - logika (dodawanie, odhaczanie, usuwanie zadań, zapis w localStorage)

## Zadania do zrobienia z Claude Code

Szczegóły i gotowe prompty są w karcie pracy z webinaru.

1. **VS Code (czat obok kodu):** filtry Wszystkie / Aktywne / Zrobione.
2. **Terminal:** stwórz `CLAUDE.md` komendą `/init`.
3. **Terminal:** napraw licznik zadań i polską odmianę ("1 zadanie", "2 zadania", "5 zadań").
4. **Terminal:** przełącznik trybu ciemnego, zapamiętywany po odświeżeniu.
5. **Dla chętnych:** subagent `reviewer`, który robi przegląd zmian na tańszym modelu.

## Uwaga

W aplikacji celowo zostawiono błąd w liczniku zadań. Nie poprawiaj go ręcznie - to materiał do zadania 3.
