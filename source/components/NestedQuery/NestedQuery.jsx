/* eslint-disable react/prefer-stateless-function */
import React from 'react';
import PropTypes from 'prop-types';
import Button from '../Button/Button';
import Rule from './Rule/Rule';
import NQRule from './NQRule';
import NQGroup from './NQGroup';
import NQObject from './NQObject';
import NQAtom from './NQAtom';
import Atom from './Atom/Atom';
import { updatePredicate, removePredicate } from './services/predicates';

import './NestedQuery.less';

class NestedQuery extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            query: new NQGroup({}),
        };
    }

    onAddRule = (parent) => {
        console.log(parent);
    };

    onAddGroup = (parent) => {
        console.log(parent);
    };

    onDelete = (rule) => {
        console.log(rule);
    };

    addRule = () => {
        this.setState({
            query: new NQGroup({
                ...this.state.query,
                predicates: [
                    ...this.state.query.predicates,
                    new NQRule({}),
                ],
            }),
        });
    };

    updateQuery = (query) => {
        this.setState({
            query: new NQGroup({
                ...query,
            }),
        });
    };

    renderRuleContent(itemPredicate) {
        if (itemPredicate instanceof NQObject) {
            return (
                <div
                    className='predicate-object'
                    key={itemPredicate.$id}
                >
                    {this.renderPredicate(itemPredicate.predicate, itemPredicate)}
                </div>
            );
        }
        if (itemPredicate instanceof NQAtom) {
            return (
                <Atom
                    data={itemPredicate}
                    key={itemPredicate.$id}
                />
            );
        }
        return null;
    }

    renderPredicate(itemPredicate, parentPredicate = null) {
        const { onRequestRuleData } = this.props;
        const ruleEl = (
            <Rule
                data={itemPredicate}
                parent={parentPredicate}
                onAddRule={this.onAddRule}
                onAddGroup={this.onAddGroup}
                onDelete={this.onDelete}
                onChange={(item) => {
                    this.updateQuery(updatePredicate(this.state.query, itemPredicate, item));
                }}
                onRequestData={(parent) => {
                    return onRequestRuleData(parent);
                }}
                key={itemPredicate.$id}
            >
                {this.renderRuleContent(itemPredicate, parentPredicate)}
            </Rule>
        );
        if (itemPredicate instanceof NQGroup) {
            return (
                <div
                    className='predicate-group'
                    key={itemPredicate.$id}
                >
                    {itemPredicate.predicates
                        .map(item => this.renderPredicate(
                            item,
                            parentPredicate instanceof NQObject ? parentPredicate : itemPredicate,
                        ))}
                </div>
            );
        }
        return ruleEl;
    }

    render() {
        return (
            <div>
                {this.renderPredicate(this.state.query)}
                <Button
                    onClick={this.addRule}
                >
                    Add Rule
                </Button>
            </div>
        );
    }
}

NestedQuery.propTypes = {
    query: PropTypes.shape({}),
    onRequestRuleData: PropTypes.func.isRequired,
};

NestedQuery.defaultProps = {
    query: {},
};

export default NestedQuery;
