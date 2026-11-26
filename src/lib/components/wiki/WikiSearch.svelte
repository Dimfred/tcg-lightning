<p>
  Search runs on a local copy of the Scryfall database, so it works offline. It
  understands most of the
  <a href="https://scryfall.com/docs/syntax" target="_blank" rel="noopener"
    >Scryfall syntax</a
  >:
</p>
<ul>
  <li>
    Colors: <code>c:rg</code>, <code>id&lt;=esper</code>, <code>c=wu</code> for exactly
    these colors, guild, shard and college names work
  </li>
  <li>
    Text: <code>o:draw</code>, <code>kw:flying</code>, <code>t:legendary</code>,
    <code>!"Lightning Bolt"</code> for an exact name, <code>~</code> in oracle text
    stands for the card's name
  </li>
  <li>
    Numbers: <code>mv>=5</code>, <code>mv:even</code>, <code>pow>tou</code>,
    <code>loy</code>, <code>devotion</code>, <code>produces:g</code>
  </li>
  <li>
    Printings: <code>s:mh3</code>, <code>cn</code>, <code>r>=rare</code>,
    <code>lang</code>, <code>year&lt;2000</code>, <code>new:art</code>,
    <code>prints</code>
  </li>
  <li>
    Formats: <code>f:commander</code>, <code>banned:</code>,
    <code>restricted:</code>
  </li>
  <li>
    <code>is:</code> and <code>not:</code>: commander, partner, companion, mdfc,
    manland, vanilla and more
  </li>
  <li>
    Combine with <code>and</code>, <code>or</code>, <code>-</code> to negate, parentheses
    and quotes
  </li>
</ul>
<p>
  Not available offline: prices, artist, block, border, frame, watermark, flavor
  text and Scryfall tags. Use <code>mv</code> instead of <code>cmc</code>.
  Regular expressions are matched as plain text.
</p>
<p>
  Vanguard, planes, schemes and Un-cards are hidden unless your query asks for
  them.
</p>

<h3>Preferred art</h3>
<ul>
  <li>Right-click a card, then Pick Art... to choose the printing you like</li>
  <li>
    It's used in search results, EDHREC and Archidekt suggestions, tokens and
    imports without an exact printing
  </li>
  <li>Your choices sync to your other devices</li>
</ul>
