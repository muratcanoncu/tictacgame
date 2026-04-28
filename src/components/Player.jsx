import { useState } from "react";

export default function Player({name, symbol, isActive}) {
	const [isEditing, setIsEditing] = useState(false);
	const [username, setUsername] = useState(name);

	function handleEditBtn() {
		setIsEditing((editing) => !editing);
	}

	function handleUsernameChange(e) {
		setUsername(e.target.value);
	}

	return (
		<li className={isActive ? 'active' : ''}>
			<span className="player">
				{isEditing ? 
					<input type="text" defaultValue={username} onChange={(e)=> handleUsernameChange(e)} required autoFocus="true" /> : <span className="player-name">{username}</span>
				}
				<span className="player-symbol">{symbol}</span>
			</span>
			<button onClick={handleEditBtn}>
				{isEditing ? 'Save' : 'Edit'}
			</button>
		</li>
	);
};