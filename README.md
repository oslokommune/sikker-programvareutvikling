# Temaveileder for sikker programvareutvikling

Siden er foreløpig beskyttet, og man vil derfor se en redirect fra sidens adresse:

http://oslokommune.github.io/sikker-programvareutvikling/

Dette vil endre seg når vi gjør siden eksternt tilgjengelig. 

## Standard oppsett av GitHub Pages

Siden er satt opp som standard GitHub Page med Jekyll: 

https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/creating-a-github-pages-site-with-jekyll

    jekyll new --skip-bundle .

    bundle install

Jekyll-themes som støttes av GitHub Pages

https://pages.github.com/themes/

Tester foreløpig ut Cayman:

https://github.com/pages-themes/cayman

## Teste siden lokalt

Start opp siden lokalt:

    bundle exec jekyll serve

Finn siden på følgende adresse:

http://127.0.0.1:4000/

## Oppsett på lokal maskin

### Oppsett på mac

https://jekyllrb.com/docs/installation/macos/

Installere Ruby:

    brew install chruby ruby-install

    ruby-install ruby 3.4.1

Konfigurere Zsh:

    echo "source $(brew --prefix)/opt/chruby/share/chruby/chruby.sh" >> ~/.zshrc
    echo "source $(brew --prefix)/opt/chruby/share/chruby/auto.sh" >> ~/.zshrc
    echo "chruby ruby-3.4.1" >> ~/.zshrc

Sjekke installasjonen:

    ruby -v

Installere Jekyll:

    gem install jekyll
