const file = [
    { id: 1, docx: "25%", pdf: "34%", mp3: "40%", psd: "5%", mp4: "1%", },
    { id: 2, docx: "95%", pdf: "5%", mp3: "0%", psd: "0%", mp4: "0%", },
    { id: 3, docx: "10%", pdf: "88%", mp3: "1%", psd: "1%", mp4: "0%", }
]


// const Statistics = ({ files = [] }) => {
//   return (
//     <ul>
//       {files.map(file => (
//         <li key={file.id}>
//           <p>Docx: {file.docx}</p>
//           <p>Pdf: {file.pdf}</p>
//           <p>Mp3: {file.mp3}</p>
//           <p>Psd: {file.psd}</p>
//         </li>
//       ))}
//     </ul>
//   );
// };
const Statistics = ({files}) => {
  return (
 <ul>
   {files.map(file => (
      <section key={file.id} className="statistics">
      <h2 className="title">Upload stats</h2>

      <ul className="stat-list">
        <li className="item">
          <span className="label">.docx</span>
          <span className="percentage"> {file.docx}</span>
        </li>
        <li className="item">
          <span className="label">.mp3</span>
          <span className="percentage"> {file.mp3}</span>
        </li>
        <li className="item">
          <span className="label">.pdf</span>
          <span className="percentage"> {file.pdf}</span>
        </li>
        <li className="item">
          <span className="label">.mp4</span>
          <span className="percentage"> {file.mp4}</span>
        </li>
      </ul>
    </section>
   ))}
 </ul>
  );
}



// const favouriteBooks = [

//  { id: "id-1", name: "JS for beginners" },

//  { id: "id-2", name: "React basics" },

//  { id: "id-3", name: "React Router overview" },

//  { id: "id-4", name: "Redux in depth" },

// ];



// const Statistics = ({ books }) => (

//  <ul>

//    {books.map(book => (

//      <li key={book.id}>{book.name}</li>

//    ))}

//  </ul>
// );
export default Statistics