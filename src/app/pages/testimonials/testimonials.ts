
import { Component, HostListener, OnInit } from '@angular/core';

interface Testimonial {
  id: number;
  text: string;
  accent?: string;
  avatarBackground?: string;
}

interface Slide {
  key: string;
  testimonial: Testimonial;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css'
})
export class Testimonials implements OnInit {

  testimonials: Testimonial[] = [
    {
      id: 1,
      text: 'საუკეთესო ხარ ძლიერი შეუპოვარი ტრენერი და მენტორი!'
    },
    {
      id: 2,
      text: 'მზე ხარ ნათ,არ დაგვიკარგავ თვითეულ გაკეთებულს,არასდროს! ჩემთვის ძალა,იმედი და მოტივაცია ხარ! მიხარიხარ!'
    },
    {
      id: 3,
      text: 'მე პირადად, ნათ, შენში ვხედავ ადამიანს, რომელიც საკუთარ მეს, საკუთარ უნარს, თვითშეფასებასა და მოტივაციას არავის დაგვაკარგინებს. პირიქით, ინსპირაცია ხარ, როგორ ვიყოთ მინიმუმ კარგები მაინც. მე ვაფასებ მაგ უნარს შენში. შენნაირები რომ გვყავდეს სულ ცოტა მაინც, ჩვენი შესაძლებლობები ვარსკვლავებს მოკრეფდა! პ.ს. ზოგჯერ განვითარებას სტიმული სჭირდება. აი, შენ სამაგალითო ხარ ამ მნიშვნელოვან შეფასებისას, გვანახებ, ვინ ვართ ჩვენ ან რა შეგვიძლია.'
    },
    {
      id: 4,
      text: 'შენ იმდენი მხარე მომეცი, მადლობა ამისთვის! სწორად დაინახო ადამიანი,მხოლოდ უჭკვიანესს შეუძლია!'
    },
    {
      id: 5,
      text: 'როგორი უნდა იყოს ლიდერი? პირველ რიგში გაწონასწორებული, ინტელექტუალური,სამართლიანი, ის უნდა იყოს გუნდის ინსპირაცია,დისციპლინირებული. ჩემთვის ცოცხალი მაგალითია ნათია!'
    },
    {
      id: 6,
      text: 'უძლიერესი მენტორი,შეუცვლელი ლიდერი, მოუსმინეთ, ენდეთ, გაყევით ნათიას,ხალხო არასდროს ინანებთ!'
    },
    {
      id: 7,
      text: 'სწორედაც, რომ მიზან მიმართულად ძლიერი გოგო ხარ, რომელიც საკუთარი გამოცდილებიდან გვეუბნება თუ როგორ არის სწორი გზა, რომელსაც შეგვიძლია ვენდოთ, გავყვეთ და გადავრჩეთ, როგორ დავიწყოთ თავიდან ყველაფერი,ან როგორ გამოვასწოროთ სიტუაცია, რათა არ გავტყდეთ, ცხოვრებამ არ დაგვჯაბნოს. მადლობა,მადლობა შენ ამისთვის!'
    },
    {
      id: 8,
      text: 'საუკეთესო მენტორი და ადამიანი ხარ!'
    },
    {
      id: 9,
      text: 'უსაზღვრო წარმატებას გისურვებ ნათ ლიდერი ხარ ლიდერებს შორის საუკეთესო მენტორი!'
    },
    {
      id: 10,
      text: 'თითოეული სიტყვა გულში მიდის ბოლომდე. საოცრება ხარ! ბედნიერი ადამიანი ვყოფილვარ რომ შენთან ურთიერთობის საშუალება მომეცა'
    },
    {
      id: 11,
      text: 'ჩემთვის ეს ტრენინგი იყო ახალი, ემოციებით დატვირთული, საინტეროსო.გავეცანი მნიშვნელოვან საკითხებს, კიდევ ერთხელ დავფიქრდი თუ რამდენად საჭიროა ემოცეიების მართვა, სწორი კომუნიკაცია და ერთმანეთის უკეთ გაგება სამუშაო პროცესში მომცემს განვითარების საშუალებას, ბევრი საკითხის პრაქტიკაში შესრულებასაც შევძლებ. გუნდურობა ერთმანეთისთვის აზრების გაზიარება ძალიან საიტერესოა. ძალიან დიდი მადლობა ნათიას და მთელ გუნდს! ჩვენ ერთი გუნდი ვართ და ყველაფერს შევძლებთ!!!'
    },
    {
      id: 12,
      text: 'არ ვიცი ეს ყველაფერი როგორ გადმოვცე, ჩემი ემოციები და შთაბეჭდილებები. ეს რაგაც ზებუნებრივია. მანიფესტის ტრენინგი ისედაც ემოციურია. მაგრამ მინდა ავღნიშნო ნათიას მიდგომები, ეს არის სასწაული მე პირადად ცხრა მთის იქიდან შემიძლია მოვიდე ამ ტრენინგის მოსასმენად, ეს ყველაფერი ნათია ჩიქოვანის დამსახურებაა!'
    },
    {
      id: 13,
      text: 'როგორც ყოველთვის ეს მითინგი იყო განსაკუთრებული, გამორჩეული. ყოველ ჯერზე ვრწმუნდები, ისე მოუთმენლად ველოდები ამ განსაკუთრებულ დღეს არამარტო მითინგის გამო, ეს ბევრად მეტია! აქ ჩვენი ემოციებით ბოლომდე ვიხარჯებით ვსაუბრობთ გულწფელად ძალიან მიხარიარო ამჯერადაც ვარ ბედნიერი და ვიღებ მონაწილეობას ამ მნიშვნელოვან დღეს! ძალიან დიდი მადლობა, მართლა ძალიან ბევრს ნიშნავს ეს დღე ჩემთვის პირადაად, მოხარული ვარ რო ესეთ ადამიანებთან მაქვს ურთიერთობა.'
    },
    {
      id: 14,
      text: 'ჩემთვის ეს შეხვედრები არის შესაძლებლობა, ვისწავლო მეტი, გავიზარდო პროფესიულად, გავიუმჯობესო უნარები და გავხდე უფრო თავდაჯერებული ჩემს საქმეში. მინდა, უკეთ დავინახო ჩემი შესაძლებლობები, გამოვასწორო სუსტი მხარეები და მიღებული ცოდნა პრაქტიკაში გამოვიყენო. ჩემთვის მნიშვნელოვანია, რომ ჩემი განვითარება აისახოს როგორც ჩემს პირად შედეგებზე, ისე გუნდის წარმატებაზე.უდიდესი მადლობა ნათი შენ ამხელა გამოცდილებისთვის თამამად შემიძლია ვთქვა რომ პიროვნულად გამზარდა და ჩამომაყალიბა საკუთარი ს ვერსიად.'
    }
  ];

  // Saturated accent colors from the site's existing palette.
  private readonly accentColors = [
    {
      accent: '#5B45A0',
      background: '#F0EDF9'
    },
    {
      accent: '#2F7358',
      background: '#E5EFE9'
    },
    {
      accent: '#48357F',
      background: '#EAE6F5'
    },
    {
      accent: '#245B45',
      background: '#EAF3EE'
    }
  ];

  slides: Slide[] = [];

  visibleCount = 1;

  // Index of the first visible slide.
  position = 0;

  animate = false;

  private isMoving = false;

  private touchX = 0;
  private touchY = 0;

  ngOnInit(): void {
    this.assignRandomColors();

    this.visibleCount = this.getVisibleCount();

    this.buildSlides(0);
  }

  // Assign one random accent combination to each testimonial.
  // The assigned colors remain unchanged during carousel navigation.
  private assignRandomColors(): void {
    this.testimonials.forEach(testimonial => {

      const randomIndex = Math.floor(
        Math.random() * this.accentColors.length
      );

      const color = this.accentColors[randomIndex];

      testimonial.accent = color.accent;
      testimonial.avatarBackground = color.background;

    });
  }

  // Calculate horizontal track movement.
  get trackTransform(): string {
    return `translateX(-${this.position * (100 / this.visibleCount)}%)`;
  }

  // Update carousel layout when screen size changes.
  @HostListener('window:resize')
  onResize(): void {

    const count = this.getVisibleCount();

    if (count === this.visibleCount) {
      return;
    }

    const total = this.testimonials.length;

    const current =
      (this.position - this.visibleCount + total) % total;

    this.visibleCount = count;

    this.buildSlides(current);
  }

  // Move forward.
  next(): void {
    this.move(1);
  }

  // Move backward.
  previous(): void {
    this.move(-1);
  }

  // Handle the end of the CSS transition.
  onTransitionEnd(event: TransitionEvent): void {

    if (event.target !== event.currentTarget) {
      return;
    }

    if (!this.animate) {
      return;
    }

    const total = this.testimonials.length;

    this.animate = false;
    this.isMoving = false;

    // Jump from cloned slides to their identical originals.
    if (this.position >= this.visibleCount + total) {

      this.position -= total;

    } else if (this.position < this.visibleCount) {

      this.position += total;

    }
  }

  // Record the initial finger position.
  onTouchStart(event: TouchEvent): void {

    this.touchX = event.changedTouches[0].clientX;
    this.touchY = event.changedTouches[0].clientY;

  }

  // Detect horizontal swipes.
  onTouchEnd(event: TouchEvent): void {

    const dx =
      event.changedTouches[0].clientX - this.touchX;

    const dy =
      event.changedTouches[0].clientY - this.touchY;

    // Ignore small movements and vertical scrolling.
    if (
      Math.abs(dx) < 50 ||
      Math.abs(dx) < Math.abs(dy)
    ) {
      return;
    }

    this.move(dx < 0 ? 1 : -1);

  }

  // Shared navigation logic.
  private move(step: number): void {

    if (this.isMoving) {
      return;
    }

    this.isMoving = true;
    this.animate = true;

    this.position += step;

  }

  // Determine how many cards fit on the screen.
  private getVisibleCount(): number {

    if (window.innerWidth >= 1100) {
      return 3;
    }

    if (window.innerWidth >= 768) {
      return 2;
    }

    return 1;

  }

  // Create cloned slides before and after original slides.
  private buildSlides(current: number): void {

    const n = this.visibleCount;

    const toSlides = (
      list: Testimonial[],
      group: string
    ): Slide[] => {

      return list.map(testimonial => ({
        key: `${group}-${testimonial.id}`,
        testimonial
      }));

    };

    this.slides = [

      // Copies of the last N testimonials.
      ...toSlides(
        this.testimonials.slice(-n),
        'before'
      ),

      // Original testimonials.
      ...toSlides(
        this.testimonials,
        'main'
      ),

      // Copies of the first N testimonials.
      ...toSlides(
        this.testimonials.slice(0, n),
        'after'
      )

    ];

    this.animate = false;
    this.isMoving = false;

    this.position = n + current;

  }

}
