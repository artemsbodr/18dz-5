const FriendList = ({ recipes = [] }) => {
    
  return (
    <ul className="friend-list">
      {recipes.map((recipe) => {
        let statusColor = null

            if (recipe.status == "isOnline") {
                statusColor = 'green';
            } else {
                statusColor = 'red';
            }
        return (
          <li key={recipe.id} className="item">
            <span 
              className="status" 
              style={{ backgroundColor: statusColor, width: '15px', height: '15px', borderRadius: '50%', display: 'inline-block' }}
            ></span>
            
            <img className="avatar" src={item.avatar} alt="User avatar" width="48" />
            <p className="name">{item.name}</p>
          </li>
        );
      })}
    </ul>
  );
};

export default FriendList;