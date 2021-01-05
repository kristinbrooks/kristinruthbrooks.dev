# Methods, Computed Properties, and Watchers

## Methods

* bound to the Vue instance --- useful for functions you would like to access in directives, other methods, etc
* when we use `@click` we will typically make a corresponding method
* example:
    ![Simple Event Handler Method Example](images/methods1.png)
    * when we say `this` inside a method we are always referring to `data`
    * automatically have access to the event `e` in the method without having to pass it in the `@mousemove` 
      (shortcut for `v-on`)
    * we are using the `v-bind` shortcut `:` to bind the style and make the changing background color as we move the 
      mouse (test it out [here](https://codepen.io/ktown/pen/QWKQWaa))
* example --- this will be an ongoing example that we will keep refining:
    ```javascript
    const App = {
      data() {
        return {
          newComment: '',
          comments: [
            'Looks great Julianne!',
            'I love the sea',
            'Where are you at?'
          ]
        }
      },
      methods: {
        addComment() {
          this.comments.push(this.newComment)
          this.newComment = ''
        }
      }
    }
    
    Vue.createApp(App).mount('#app')
    ```
    ```html
    <div id="app">
      <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/28963/vue-post-photo.jpg" class="main-photo">
      <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/28963/vue-main-profile.jpg" class="main-profile">
      <div class="main-info">
        <span class="name">Julianne Delfina</span> 
        <h3>"It's lovely after it rains"</h3>
      </div>
      <hr>
    
      <ul>
        <li v-for="comment in comments" :key="comment">
          {{ comment }}
        </li>
      </ul>
    
      <input
        @keyup.enter="addComment"
        v-model="newComment"
        placeholder="Add a comment"
      />
    </div>    
    ```
    ```scss
    body {
    font-family: 'Playfair Display', serif;
    }
    
    #app {
    background: #212222;
    color: #fff;
    letter-spacing: 0.04em;
    text-align: center;
    margin: 60px;
    width: 370px;
    margin: 0 auto;
    display: table;
    padding: 20px;
    line-height: 1.4em;
    }
    
    .name {
    color: #ccc;
    }
    
    small {
    color: #bbb;
    font-size: 10px;
    }
    
    h3 {
    margin: 5px 0 4px;
    }
    
    .main-photo {
    width: 300px;
    }
    
    .main-profile {
    float: left;
    border: 3px solid white;
    margin: -25px 0 0 20px;
    position: relative;
    width: 80px;
    }
    
    .main-info {
    float: left;
    padding: 10px 20px;
    text-align: left;
    margin-bottom: 15px;
    &:after {
    content: "";
    display: table;
    clear: both;
    }
    }
    
    li {
    list-style: none outside none;
    text-align: left;
    padding: 10px 0;
    border-bottom: 1px solid #555;
    }
    
    ul {
    margin: 0;
    padding: 0 35px;
    }
    
    hr {
    margin: 75px 0 0 32px;
    width: 300px;
    border-top: 0;
    border-bottom: 1px solid #555;
    }
    
    input {
    font-family: 'Playfair Display', serif;
    width: 280px;
    margin: 30px 0;
    padding: 8px 10px;
    outline: 0;
    }
    ```
    ![Output](images/methods2.png)


