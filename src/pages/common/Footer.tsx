import React from 'react'

function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 sm:px-6 lg:px-8 py-3 z-30">
      <div className="text-xs sm:text-sm text-muted-foreground text-center">
        Woldia University Clinical Management System • © {new Date().getFullYear()}
      </div>
    </footer>
  )
}

export default Footer


