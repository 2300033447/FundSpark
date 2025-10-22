import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props){
    super(props);
    this.state = {error: null, info: null};
  }
  componentDidCatch(error, info){
    console.error('ErrorBoundary caught', error, info);
    this.setState({error, info});
  }
  render(){
    if(this.state.error){
      return (
        <div style={{padding:40,fontFamily:'Inter, system-ui, sans-serif'}}>
          <h2>Something went wrong</h2>
          <pre style={{whiteSpace:'pre-wrap',background:'#fff1f0',padding:12,borderRadius:8}}>{String(this.state.error)}</pre>
          <details style={{marginTop:12}}>
            <summary>Stack</summary>
            <pre style={{whiteSpace:'pre-wrap'}}>{this.state.info && this.state.info.componentStack}</pre>
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}
