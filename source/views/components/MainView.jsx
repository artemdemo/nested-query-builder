/* eslint-disable react/sort-comp */
import React from 'react';
import _get from 'lodash/get';
import events, { eventNames } from '../../services/events';
import NestedQuery from '../../components/NestedQuery/NestedQuery';
import Button from '../../components/Button/Button';
import clearQuery from '../../components/NestedQuery/services/clearQuery';
import { loadPredicates } from '../../model/predicates/predicatesReq';

const STORED_QUERY = 'STORED_QUERY';

class MainView extends React.PureComponent {
    state = {
        query: null,
        rawQuery: null,
        shouldClearQuery: true,
        queryIsValid: true,
    };

    nestedQueryRef = React.createRef();

    componentDidMount() {
        events.on(eventNames.SET_QUERY, (rawQuery) => {
            this.setState({ rawQuery });
        });
    }

    renderButtons() {
        return (
            <React.Fragment>
                <Button
                    onClick={() => {
                        this.setState({
                            queryIsValid: this.nestedQueryRef.current.validate(),
                        });
                    }}
                >
                    Validate query
                </Button>
                {' '}
                <Button
                    onClick={() => {
                        if (this.nestedQueryRef.current.validate()) {
                            localStorage.setItem(STORED_QUERY, JSON.stringify(clearQuery(this.state.query)));
                        }
                    }}
                    disabled={!this.state.query}
                >
                    Save current query
                </Button>
            </React.Fragment>
        );
    }

    render() {
        return (
            <React.Fragment>
                <NestedQuery
                    query={this.state.rawQuery}
                    onRequestRuleData={(parentPredicate) => {
                        // Notice, that this function is accepting `parentPredicate`.
                        // It's data about _parent_ element, not actually Selector of the child element.
                        const baseRi = _get(parentPredicate, 'baseRi', null);
                        return loadPredicates(baseRi);
                    }}
                    onChange={(query) => {
                        console.log(query);
                        this.setState({ query });
                    }}
                    validateAtomValue={(value, prevAtomObject) => {
                        const max = _get(prevAtomObject, 'data.max', null);
                        const min = _get(prevAtomObject, 'data.min', null);
                        if (max !== null && min !== null) {
                            const numValue = parseFloat(value);
                            return numValue <= max && numValue >= min;
                        }
                        return true;
                    }}
                    ref={this.nestedQueryRef}
                />
                <br />
                {this.renderButtons()}
                <hr />
                <div className='form-group form-check'>
                    <input
                        type='checkbox'
                        className='form-check-input'
                        id='clearQuery'
                        checked={this.state.shouldClearQuery}
                        onChange={() => {
                            this.setState(prevState => ({
                                shouldClearQuery: !prevState.shouldClearQuery,
                            }));
                        }}
                    />
                    <label className='form-check-label' htmlFor='clearQuery'>Clear query</label>
                </div>
                <hr />
                <pre>
                    queryIsValid: {this.state.queryIsValid ? 'true' : 'false'}
                </pre>
                <pre>
                    {JSON.stringify(
                        this.state.shouldClearQuery ? clearQuery(this.state.query) : this.state.query,
                        null,
                        2,
                    )}
                </pre>
            </React.Fragment>
        );
    }
}

export default MainView;
