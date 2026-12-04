function Flow({ labels, articleId }) {
  return labels.map((label, index) => {
    const y = 36 + index * 30
    const last = index === labels.length - 1
    return (
      <g key={label}>
        {!last && <line x1="160" y1={y + 21} x2="160" y2={y + 28} stroke="#64746c" markerEnd={`url(#arrow-${articleId})`} />}
        <rect x="100" y={y} width="120" height="21" rx="4" fill={last ? '#dce9df' : '#e4e9e5'} stroke={last ? '#91aa98' : '#cbd3cc'} />
        <text x="160" y={y + 14} textAnchor="middle" fill={last ? '#315842' : '#344039'} fontSize="9" fontFamily="system-ui">{label}</text>
      </g>
    )
  })
}

export default function TechnicalThumbnail({ article }) {
  const labels = article.diagram
  const markerId = `arrow-${article.id}`
  return (
    <div className="w-full h-40 overflow-hidden rounded-lg bg-[#edf0ec] border border-[#dfe4df] flex items-center justify-center">
      <svg viewBox="0 0 320 160" className="w-full h-full" role="img" aria-label={`${article.title}: ${labels.join(' to ')}`}>
        <defs><marker id={markerId} markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7z" fill="#64746c" /></marker></defs>
        <text x="18" y="20" fill="#718078" fontSize="8" fontFamily="system-ui" letterSpacing="1.2">{article.number} / {article.category.toUpperCase()}</text>

        {article.id === 'ec2-constraints' && <g>
          <rect x="49" y="34" width="222" height="91" rx="7" fill="#f3f5f2" stroke="#cbd3cc" />
          <text x="62" y="51" fill="#315842" fontSize="10" fontFamily="system-ui">EC2</text>
          {['Frontend', 'Backend', 'Containers'].map((label, index) => <g key={label}><rect x={62 + index * 67} y="63" width="59" height="30" rx="4" fill="#e4e9e5" stroke="#cbd3cc" /><text x={91 + index * 67} y="81" textAnchor="middle" fill="#344039" fontSize="7.5" fontFamily="system-ui">{label}</text></g>)}
          <text x="160" y="111" textAnchor="middle" fill="#657168" fontSize="8" fontFamily="system-ui">Resource constraints</text>
        </g>}

        {article.id === 'tenant-security' && <g>
          {[['Tenant A', 31], ['Tenant B', 119], ['Tenant C', 207]].map(([label, x]) => <g key={label}><rect x={x} y="39" width="80" height="48" rx="5" fill="#e4e9e5" stroke="#638071" strokeDasharray="3 3" /><text x={x + 40} y="67" textAnchor="middle" fill="#344039" fontSize="9" fontFamily="system-ui">{label}</text><line x1={x + 40} y1="88" x2={x + 40} y2="106" stroke="#64746c" /></g>)}
          <rect x="62" y="108" width="196" height="24" rx="5" fill="#dce9df" stroke="#91aa98" /><text x="160" y="124" textAnchor="middle" fill="#315842" fontSize="9" fontFamily="system-ui">Shared infrastructure · isolated data</text>
        </g>}

        {article.id === 'message-throughput' && <g>
          <text x="62" y="76" textAnchor="middle" fill="#344039" fontSize="17" fontFamily="system-ui" fontWeight="600">~200</text><text x="62" y="92" textAnchor="middle" fill="#7e8881" fontSize="8" fontFamily="system-ui">messages / sec</text>
          <line x1="104" y1="80" x2="216" y2="80" stroke="#64746c" strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
          <text x="160" y="65" textAnchor="middle" fill="#657168" fontSize="7.5" fontFamily="system-ui">FLOW ENGINE + SCALING</text>
          <text x="258" y="76" textAnchor="middle" fill="#315842" fontSize="17" fontFamily="system-ui" fontWeight="600">~800</text><text x="258" y="92" textAnchor="middle" fill="#7e8881" fontSize="8" fontFamily="system-ui">messages / sec</text>
        </g>}

        {!['ec2-constraints', 'tenant-security', 'message-throughput'].includes(article.id) && <Flow labels={labels} articleId={article.id} />}
      </svg>
    </div>
  )
}
