import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 

interface Quest {
  id: number;
  name: string;
  completed: boolean;
}

const INITIAL_QUESTS: Quest[] = [
    { id: 1, name: 'Сходи до Неба (Seven Thousand Steps)', completed: false },
    { id: 2, name: 'Розшукати Медальйон Амулета Короля', completed: false },
    { id: 3, name: 'Очистити підземелля від Драугрів', completed: true },
    { id: 4, name: 'Отримати Меч Ярла у Вайтрані', completed: false }
];

@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  template: `
    <div class="skyrim-scroll-container">
      <h1 class="text-yellow-500">Щоденник Драконородженого</h1>

      <p class="subtitle">Додати нове завдання:</p>
      <div class="flex mb-8 space-x-2">
        <input
          type="text"
          placeholder="Наприклад: Вбити Дракона Мірмульніра"
          class="flex-grow p-2 border border-red-700 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600/50 shadow-inner"
          [(ngModel)]="newQuestName"
          (keyup.enter)="addQuest()"
        />
        <button (click)="addQuest()" class="add-button">
          + Додати
        </button>
      </div>

      <p class="subtitle-list">Поточні цілі та завдання:</p>
      
      <div class="quest-list">
        @for (quest of quests(); track quest.id) {
          <div 
            class="quest-item"
            [class.completed]="quest.completed"
            (click)="toggleCompletion(quest.id)"
          >
            <span class="quest-name">{{ quest.name }}</span>
            <span class="status-icon">
              @if (quest.completed) {
                ✅ Виконано
              } @else {
                ⏳ Активний
              }
            </span>
          </div>
        }
      </div>

      <div class="footer-note">
        <p>Натисніть на завдання, щоб змінити його статус.</p>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&display=swap');

    :host {
      display: block;
      background-color: #0d0d0d;
      min-height: 100vh;
      padding: 20px;
    }

    .skyrim-scroll-container {
      max-width: 700px;
      margin: 50px auto;
      padding: 40px;
      background-color: #38312e; /* Темний пергамент */
      color: #e0d9c8;
      border: 8px solid #5d4037; /* Коричнева рамка */
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.9);
      font-family: Arial, sans-serif;
      border-radius: 4px;
    }

    h1 {
      font-family: 'Cinzel', serif;
      text-align: center;
      color: #ffd700; /* Золотий */
      text-shadow: 1px 1px 2px #000;
      border-bottom: 2px solid #5d4037;
      padding-bottom: 10px;
      margin-top: 0;
      font-size: 2.2rem;
    }

    .subtitle, .subtitle-list {
      font-style: italic;
      margin-bottom: 15px;
      color: #c9c0ac;
    }

    .add-button {
      background-color: #a0522d;
      color: white;
      padding: 8px 15px;
      border-radius: 6px;
      font-weight: bold;
      transition: background-color 0.2s;
      border: 1px solid #8B4513;
    }

    .add-button:hover {
      background-color: #8B4513;
    }

    .quest-item {
      display: flex;
      justify-content: space-between;
      padding: 12px;
      border-bottom: 1px dashed #5d4037;
      cursor: pointer;
      transition: background-color 0.3s, opacity 0.3s;
      background-color: #2e2622;
      margin-bottom: 5px;
      border-radius: 3px;
    }

    .quest-item:hover {
      background-color: #3f352f;
    }

    .quest-name {
      font-weight: 500;
    }

    .status-icon {
      font-size: 0.9em;
      font-weight: bold;
      color: #708090;
    }

    /* Стиль для виконаного завдання */
    .completed {
      opacity: 0.7;
      background-color: #26382e; /* Темно-зелений */
    }

    .completed .quest-name {
      text-decoration: line-through;
      color: #a0a0a0;
    }

    .completed .status-icon {
      color: #7cfc00;
    }

    .footer-note {
      text-align: center;
      margin-top: 30px;
      font-size: 0.85em;
      color: #888;
    }
  `]
})
export class AppComponent {
  quests = signal<Quest[]>(INITIAL_QUESTS);
  
  newQuestName: string = '';

  toggleCompletion(questId: number) {
    this.quests.update(currentQuests =>
      currentQuests.map(q => 
        q.id === questId ? { ...q, completed: !q.completed } : q
      )
    );
  }

  addQuest() {
    const name = this.newQuestName.trim();
    if (!name) return;

    const newQuest: Quest = {
      id: Date.now(), 
      name: name,
      completed: false
    };

    this.quests.update(currentQuests => [newQuest, ...currentQuests]);
    
    this.newQuestName = '';
  }
}