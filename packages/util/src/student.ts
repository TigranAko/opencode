export class Student {
  constructor(
    public readonly fullName: string,
    public readonly group: string,
    public readonly course: number,
    public averageGrade: number = 4.5,
  ) {}

  getInfo(): string {
    return `${this.fullName}, группа ${this.group}, ${this.course} курс, средний балл ${this.averageGrade.toFixed(2)}`
  }

  isExcellent(): boolean {
    return this.averageGrade >= 4.8
  }
}
