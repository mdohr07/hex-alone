import type { Token } from "../types";

interface TokenMenuProps {
        onAddToken?: () => void;
        tokens: Token[];
}

export function TokenMenu({
        onAddToken,
        tokens
}: TokenMenuProps) {
    const unplacedTokens = tokens.filter(tkn => !tkn.placed);

    return (
        <div className="tokenMenu">
            <button onClick={onAddToken} className="addToken">+</button>
            {unplacedTokens.map(token => (
                <div
                    key={token.id}
                    /* className="tokenMenu-token" */
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('tokenId', token.id)}
                    style={{ backgroundColor: token.color, width: 45, height: 45, marginLeft: 10, borderRadius: '50%' }}
                    />
            ))}
        </div>
    )
}