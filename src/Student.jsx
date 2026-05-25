function Student() {

  // variables
  const name = "A";
  const age = 21;
  const isStudent = true;
  const hasFees = true;

  // bonus variables
  const city = "Delhi";
  const marks = 85;

  return (
    <>

      {/* Name in uppercase */}
      <h2>{name.toUpperCase()}</h2>

      {/* Age */}
      <p>Age: {age}</p>

      {/* Student status */}
      {
        isStudent
          ? <p>✅ Currently Studying</p>
          : <p>❌ Working Professional</p>
      }

      {/* Fees */}
      {
        hasFees && <button>Pay Fees</button>
      }

      {/* Bonus */}
      <p>Hello {name}, from {city}</p>

      {
        marks >= 40
          ? <p>✅ Passed</p>
          : <p>❌ Failed</p>
      }

    </>
  );
}

export default Student;