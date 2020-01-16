/* eslint-disable react/prefer-stateless-function */
import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import Button from '../Button/Button';
import NQRule from './NQRule';
import NQGroup from './NQGroup';
import NQAtom from './NQAtom';
import Predicate from './Predicate/Predicate';
import removePredicate from './services/removePredicate';
import wrapQueryObject from './services/wrapQueryObject';
import updatePredicate from './services/updatePredicate';
import validateQuery from './services/validateQuery';
import addToParent from './services/addToParent';
import { operatorTypes } from './constants';

class NestedQuery extends React.PureComponent {
    state = {
        // eslint-disable-next-line react/no-unused-state
        rawQuery: null,
        query: null,
    };

    static getDerivedStateFromProps(props, state) {
        if (props.query !== state.rawQuery) {
            const query = wrapQueryObject(props.query);
            const { onChange } = props;
            onChange && onChange(query);
            return {
                rawQuery: props.query,
                query,
            };
        }
        return null;
    }

    /**
     * Add child to the given directParent
     * @param directParent {NQGroup|NQObject|null} - direct parent, that should receive child
     */
    onAddRule = (directParent) => {
        this.addEntry(
            directParent,
            new NQRule({}),
        );
    };

    /**
     * Add group to the given directParent
     * @param directParent {NQGroup|NQObject|null} - direct parent, that should receive child
     */
    onAddGroup = (directParent) => {
        this.addEntry(
            directParent,
            new NQGroup({
                predicates: [
                    new NQRule({}),
                ],
            }),
        );
    };

    onDelete = (predicate) => {
        this.updateQuery(removePredicate(this.state.query, predicate));
    };

    /**
     * Add child entry to the given directParent
     * @param directParent {NQGroup|NQObject|null} - direct parent, that should receive child
     * @param entry {NQGroup|NQRule}
     */
    addEntry(directParent, entry) {
        if (!directParent) {
            // The only case when there is no parent is when there is only one rule.
            // I just need to convert it to NQGroup.
            this.updateQuery(new NQGroup({
                predicates: [
                    this.state.query,
                    entry,
                ],
            }));
        } else {
            const newPredicate = addToParent(
                directParent,
                entry,
            );
            if (newPredicate) {
                this.updateQuery(updatePredicate(
                    this.state.query,
                    directParent,
                    newPredicate,
                ));
            }
        }
    }

    /**
     * Proactively validate query.
     * As a result errors will be highlighted.
     * @public
     * @return {boolean}
     */
    validate = () => {
        const validationGroupsResults = validateQuery(this.state.query);
        this.updateQuery(validationGroupsResults.query);
        return validationGroupsResults.isValid;
    };

    addRule = () => {
        // If there is only one rule, it shouldn't be wrapped in NQGroup (server requirements)
        if (!this.state.query) {
            this.updateQuery(new NQRule({}));
        } else if (this.state.query instanceof NQGroup === false) {
            // When we add additional rule, then we need to wrap it in the group
            this.updateQuery(new NQGroup({
                predicates: [
                    this.state.query,
                    new NQRule({}),
                ],
            }));
        } else {
            // Next time we add rule, we should base it on existing `query`.
            // This way we'll keep previously defined id for the group.
            this.updateQuery(new NQGroup({
                ...this.state.query,
                predicates: [
                    ..._get(this.state, 'query.predicates', []),
                    new NQRule({}),
                ],
            }));
        }
    };

    /**
     * Handle atom value change
     * @param predicate {NQAtom}
     * @param predicate.data {object} - original selected object
     * @param predicate.name {string}
     * @param predicate.baseRi {string} - resource identifier (arbitrary id, provided by the user)
     * @param data {object}
     * @param data.operator {object}
     * @param data.operator {string}
     * @param data.value {string}
     * @param data.valid {boolean}
     */
    handleChangeAtom = (predicate, data) => {
        this.updateQuery(updatePredicate(
            this.state.query,
            predicate,
            new NQAtom({
                name: predicate.name,
                baseRi: predicate.baseRi,
                value: data.value,
                operator: data.operator,
                valid: data.valid,
            }),
        ));
    };

    /**
     * Handle atom value validation
     * @param value {string} - atom value
     * @param prevAtomObject {NQAtom} - previous atom object (before value change)
     * @returns {boolean}
     *      `true` - if value is valid
     *      `false` - if value is not valid
     */
    handleAtomValidation = (value, prevAtomObject) => {
        const { validateAtomValue } = this.props;
        return validateAtomValue(value, prevAtomObject);
    };

    handleOperatorChange = (group) => {
        this.updateQuery(updatePredicate(
            this.state.query,
            group,
            new NQGroup({
                group_operator: group.group_operator === operatorTypes.AND ? operatorTypes.OR : operatorTypes.AND,
                predicates: group.predicates,
            }),
        ));
    };

    handleQueryChange = (itemPredicate, item) => {
        this.updateQuery(updatePredicate(this.state.query, itemPredicate, item));
    };

    updateQuery = (query) => {
        const { onChange } = this.props;
        this.setState({
            query,
        }, () => {
            onChange && onChange(this.state.query);
        });
    };

    renderAddButton() {
        if (!this.state.query) {
            return (
                <Button
                    onClick={this.addRule}
                >
                    Add Rule
                </Button>
            );
        }
        return null;
    }

    render() {
        const { onRequestRuleData } = this.props;
        return (
            <div>
                <Predicate
                    itemPredicate={this.state.query}
                    onAddRule={this.onAddRule}
                    onAddGroup={this.onAddGroup}
                    onDelete={this.onDelete}
                    onQueryChange={this.handleQueryChange}
                    onOperatorChange={this.handleOperatorChange}
                    onRequestRuleData={onRequestRuleData}
                    onAtomChange={this.handleChangeAtom}
                    onAtomValidation={this.handleAtomValidation}
                />
                {this.renderAddButton()}
            </div>
        );
    }
}

NestedQuery.propTypes = {
    // eslint-disable-next-line react/no-unused-prop-types
    query: PropTypes.shape({}),
    onChange: PropTypes.func,
    validateAtomValue: PropTypes.func,
    onRequestRuleData: PropTypes.func.isRequired,
};

NestedQuery.defaultProps = {
    query: {},
    onChange: null,
    validateAtomValue: null,
};

export default NestedQuery;
