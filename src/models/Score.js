export class Score {
  constructor(
    course,
    holes = 18,
    total = 0,
    par = null,
    rating = null,
    slope = null,
    date = null
  ) {
    this.course = String(course ?? "");
    this.holes = Number(holes) === 9 ? 9 : 18;
    this.total = Number(total) || 0;

    this.par = par !== null && par !== undefined && par !== ""
      ? Number(par)
      : null;

    this.rating = rating !== null && rating !== undefined && rating !== ""
      ? Number(rating)
      : null;

    this.slope = slope !== null && slope !== undefined && slope !== ""
      ? Number(slope)
      : null;

    this.date = date || null;
  }

  static fromCard(obj = {}) {
    return new Score(
      obj.course,
      obj.holes,
      obj.total,
      obj.par,
      obj.rating,
      obj.slope,
      obj.date
    );
  }
}


